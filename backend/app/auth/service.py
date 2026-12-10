"""Authentication service."""
from fastapi import HTTPException, status
import httpx
from app.core.db import get_db
from app.core.utils import get_password_hash, verify_password, create_access_token
from app.auth.models import (
    RegisterRequest,
    LoginRequest,
    UpdateUserRequest,
    AuthResponse,
    UserResponse,
)
from app.auth.google_utils import verify_google_id_token
from app.core.config import settings
from v2.modules.organizations.provisioning import ensure_v2_tenancy_quietly
from supabase import create_client, Client
import logging

logger = logging.getLogger(__name__)

class AuthService:
    """Service for authentication logic."""
    
    @staticmethod
    async def register(body: RegisterRequest) -> AuthResponse:
        """Register a new user."""
        db = get_db()
        
        # Valid roles (expanded list)
        role = None
        if body.role:
            role_candidate = body.role.strip().upper()
            valid_roles = ["ADMIN", "TEACHER", "AUDITOR", "STUDENT", "UNIVERSITY", "INSTITUTION", "OTHER"]
            if role_candidate in valid_roles:
                role = role_candidate
            else:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Invalid role: {body.role}"
                )

        
        # Check if user already exists
        existing_user = await db.user.find_unique(where={"email": body.email})
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
        
        # Validate institution if provided
        if body.institutionId:
            institution = await db.institution.find_unique(where={"id": body.institutionId})
            if not institution:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Institution not found"
                )
        
        # Hash password
        hashed_password = get_password_hash(body.password)
        
        # Create user
        try:
            user = await db.user.create(
                data={
                    "name": body.name,
                    "email": body.email,
                    "password": hashed_password,
                    "role": role,
                    "institutionId": body.institutionId,
                }
            )
            
            # Auto-create default institution if none was provided
            institution_name = None
            if not body.institutionId:
                default_institution = await db.institution.create(
                    data={
                        "name": f"{user.name}'s Institution",
                    }
                )
                user = await db.user.update(
                    where={"id": user.id},
                    data={"institutionId": default_institution.id}
                )
                institution_name = default_institution.name
            elif institution is not None:
                institution_name = institution.name

            # Give the account its v2 organization, campus and campus role
            # before any v2 surface can read. Idempotent, so a repeat signup or
            # sign-in never creates a second one.
            await ensure_v2_tenancy_quietly(
                institution_id=user.institutionId,
                user_id=user.id,
                user_email=user.email,
                institution_name=institution_name,
                hashed_password=hashed_password,
            )
            
            # Create access token
            access_token = create_access_token(data={"sub": user.id, "role": user.role})
            
            return AuthResponse(
                user=UserResponse.model_validate(user),
                access_token=access_token
            )
        except Exception as e:
            logger.exception("Error creating user")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to create user"
            )

    @staticmethod
    async def login(body: LoginRequest) -> AuthResponse:
        """Login user and return access token."""
        db = get_db()
        
        user = await db.user.find_unique(where={"email": body.email})
        
        if not user or not verify_password(body.password, user.password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
                headers={"WWW-Authenticate": "Bearer"},
            )
        
        # Heal any account that predates v2 tenancy provisioning, and keep it
        # idempotent for accounts that already have their organization.
        await ensure_v2_tenancy_quietly(
            institution_id=user.institutionId,
            user_id=user.id,
            user_email=user.email,
            hashed_password=user.password,
        )

        access_token = create_access_token(data={"sub": user.id, "role": user.role})
        
        return AuthResponse(
            user=UserResponse.model_validate(user),
            access_token=access_token
        )

    @staticmethod
    async def login_with_google(id_token: str) -> AuthResponse:
        """Login or register a user using a Google ID token."""
        return await AuthService._auth_from_google_id_token(id_token)

    @staticmethod
    async def google_oauth_callback(code: str, redirect_uri: str) -> AuthResponse:
        """
        Exchange Google OAuth authorization code for tokens and login/register user.
        Used when redirect_uri is the frontend (e.g. ayn.vercel.app) so Google shows that domain.
        """
        if not settings.GOOGLE_CLIENT_ID or not settings.GOOGLE_CLIENT_SECRET:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Google OAuth is not configured (missing client_id or client_secret).",
            )

        # Validate redirect_uri matches allowed frontend
        allowed = settings.FRONTEND_URL.rstrip("/")
        if not redirect_uri.startswith(allowed):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid redirect_uri.",
            )

        async with httpx.AsyncClient() as client:
            resp = await client.post(
                "https://oauth2.googleapis.com/token",
                data={
                    "code": code,
                    "client_id": settings.GOOGLE_CLIENT_ID,
                    "client_secret": settings.GOOGLE_CLIENT_SECRET,
                    "redirect_uri": redirect_uri,
                    "grant_type": "authorization_code",
                },
                headers={"Content-Type": "application/x-www-form-urlencoded"},
            )

        if resp.status_code != 200:
            err_body = resp.text
            logger.error(f"[Google OAuth] Token exchange failed ({resp.status_code}): {err_body}")
            try:
                err_json = resp.json()
                hint = err_json.get("error_description") or err_json.get("error", "")
                if hint:
                    raise HTTPException(
                        status_code=status.HTTP_401_UNAUTHORIZED,
                        detail=f"Google OAuth: {hint}",
                    )
            except HTTPException:
                raise
            except Exception:
                pass
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Failed to exchange authorization code.",
            )

        data = resp.json()
        id_token_str = data.get("id_token")
        if not id_token_str:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="No ID token in Google response.",
            )

        return await AuthService._auth_from_google_id_token(id_token_str)

    @staticmethod
    async def _auth_from_google_id_token(id_token_str: str) -> AuthResponse:
        """Shared logic: verify ID token and create/find user."""
        db = get_db()
        payload = verify_google_id_token(id_token_str)
        email = payload.get("email")
        name = payload.get("name") or email

        if not email:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Google account does not have a verified email.",
            )

        user = await db.user.find_unique(where={"email": email})

        if not user:
            placeholder_password = get_password_hash("google-oauth-user")
            try:
                user = await db.user.create(
                    data={
                        "name": name,
                        "email": email,
                        "password": placeholder_password,
                        "role": None,
                    }
                )
                default_institution = await db.institution.create(
                    data={"name": f"{user.name}'s Institution"}
                )
                user = await db.user.update(
                    where={"id": user.id},
                    data={"institutionId": default_institution.id},
                )
            except Exception as e:
                logger.error(f"Error creating Google user: {e}")
                raise HTTPException(
                    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                    detail="Failed to create user from Google account.",
                )

        await ensure_v2_tenancy_quietly(
            institution_id=user.institutionId,
            user_id=user.id,
            user_email=user.email,
            hashed_password=getattr(user, "password", None),
        )

        access_token = create_access_token(data={"sub": user.id, "role": user.role})
        return AuthResponse(
            user=UserResponse.model_validate(user),
            access_token=access_token,
        )

    @staticmethod
    async def sync_with_supabase(access_token: str) -> AuthResponse:
        """Verify a Supabase access token and return a local access token."""
        logger.info("[Supabase Sync] Starting Supabase token verification...")
        db = get_db()
        
        try:
            key = settings.SUPABASE_SERVICE_KEY or settings.SUPABASE_KEY
            logger.info(f"[Supabase Sync] Using {'SERVICE_KEY' if settings.SUPABASE_SERVICE_KEY else 'ANON_KEY'}")
            supabase: Client = create_client(settings.SUPABASE_URL, key)
            
            res = supabase.auth.get_user(access_token)
            if not res or not res.user:
                logger.error("[Supabase Sync] Invalid token - no user returned")
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Invalid Supabase token"
                )
            
            supabase_user = res.user
            email = supabase_user.email
            name = supabase_user.user_metadata.get("full_name") or email
            logger.info(f"[Supabase Sync] Token verified for user: {email}")
        except HTTPException:
            raise
        except Exception as e:
            logger.error(f"[Supabase Sync] Verification error: {e}")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail=f"Failed to verify Supabase token: {str(e)}"
            )

        user = await db.user.find_unique(where={"email": email})

        if not user:
            logger.info(f"[Supabase Sync] User not found, creating new user...")
            placeholder_password = get_password_hash("supabase-oauth-user")

            try:
                user = await db.user.create(
                    data={
                        "name": name,
                        "email": email,
                        "password": placeholder_password,
                        "role": None,
                    }
                )
                
                default_institution = await db.institution.create(
                    data={
                        "name": f"{user.name}'s Institution",
                    }
                )
                user = await db.user.update(
                    where={"id": user.id},
                    data={"institutionId": default_institution.id}
                )
                logger.info(f"[Supabase Sync] User created successfully: {user.id}")
            except Exception as e:
                logger.error(f"[Supabase Sync] Error creating user: {e}")
                raise HTTPException(
                    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                    detail="Failed to create user from Supabase account.",
                )

        await ensure_v2_tenancy_quietly(
            institution_id=user.institutionId,
            user_id=user.id,
            user_email=user.email,
            hashed_password=getattr(user, "password", None),
        )

        local_access_token = create_access_token(data={"sub": user.id, "role": user.role})
        
        return AuthResponse(
            user=UserResponse.model_validate(user),
            access_token=local_access_token
        )

    @staticmethod
    async def get_user_by_id(user_id: str) -> UserResponse:
        """Get user by ID."""
        db = get_db()
        user = await db.user.find_unique(where={"id": user_id})
        
        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found"
            )
        
        return UserResponse.model_validate(user)

    @staticmethod
    async def update_user(user_id: str, body: UpdateUserRequest) -> UserResponse:
        """Update user profile."""
        db = get_db()
        
        if body.name is None:
            return await AuthService.get_user_by_id(user_id)

        try:
            updated = await db.user.update(
                where={"id": user_id},
                data={"name": body.name},
            )
            return UserResponse.model_validate(updated)
        except Exception as e:
            logger.error(f"Error updating user: {e}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to update user"
            )

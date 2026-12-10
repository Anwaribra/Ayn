"""Provision the v2 tenancy rows for an institution and one of its users.

The v2 modules scope every read to a campus reached through
``v2_user_campus_roles``. A new signup only created the V1 institution, so
every v2 surface had no campus to resolve and answered 404.

This helper is idempotent by construction: the organization is keyed by the V1
institution id, the campus is looked up by organization, the v2 user by the V1
user id, and the role row by (user, campus). Running it on signup, on sign-in or
twice in a row never creates a second organization, campus or role.
"""
import logging
import uuid

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from v2.core.database import async_session_maker
from v2.modules.organizations.models import (
    Campus,
    Organization,
    RoleEnum,
    User,
    UserCampusRole,
)

logger = logging.getLogger(__name__)

DEFAULT_CAMPUS_SUFFIX = "Main Campus"
V2_MANAGED_PASSWORD = "!managed-by-v1"


async def ensure_v2_tenancy(
    institution_id: str | None,
    user_id: str | None,
    user_email: str | None,
    institution_name: str | None = None,
    hashed_password: str | None = None,
    role: RoleEnum = RoleEnum.ENTITY_ADMIN,
) -> uuid.UUID | None:
    """Make sure the org, campus, v2 user and campus role exist. Returns campus id."""
    if not institution_id or not user_id:
        return None
    try:
        org_id = uuid.UUID(str(institution_id))
        usr_id = uuid.UUID(str(user_id))
    except (ValueError, AttributeError, TypeError):
        logger.warning(
            "v2 tenancy skipped for non-uuid ids: institution=%s user=%s",
            institution_id,
            user_id,
        )
        return None

    async with async_session_maker() as db:  # type: AsyncSession
        org = await db.get(Organization, org_id)
        if org is None:
            org = Organization(id=org_id, name=institution_name or "Institution")
            db.add(org)
            await db.flush()
        elif institution_name and org.name != institution_name:
            org.name = institution_name

        campus = (
            await db.execute(
                select(Campus)
                .where(Campus.organization_id == org_id, Campus.deleted_at.is_(None))
                .order_by(Campus.created_at)
                .limit(1)
            )
        ).scalar_one_or_none()
        if campus is None:
            campus = Campus(
                organization_id=org_id,
                name=f"{org.name} {DEFAULT_CAMPUS_SUFFIX}".strip(),
            )
            db.add(campus)
            await db.flush()

        user = await db.get(User, usr_id)
        if user is None:
            user = User(
                id=usr_id,
                email=user_email or f"{usr_id}@institution.local",
                hashed_password=hashed_password or V2_MANAGED_PASSWORD,
            )
            db.add(user)
            await db.flush()
        elif user_email and user.email != user_email:
            user.email = user_email

        existing_role = (
            await db.execute(
                select(UserCampusRole)
                .where(
                    UserCampusRole.user_id == usr_id,
                    UserCampusRole.campus_id == campus.id,
                )
                .limit(1)
            )
        ).scalar_one_or_none()
        if existing_role is None:
            db.add(
                UserCampusRole(user_id=usr_id, campus_id=campus.id, role=role)
            )

        await db.commit()
        return campus.id


async def ensure_v2_tenancy_quietly(**kwargs) -> uuid.UUID | None:
    """Same as ensure_v2_tenancy, but never lets a v2 failure break V1 auth."""
    try:
        return await ensure_v2_tenancy(**kwargs)
    except Exception as exc:  # noqa: BLE001 - provisioning must not break sign-in
        logger.warning("v2 tenancy provisioning failed: %s", exc)
        return None

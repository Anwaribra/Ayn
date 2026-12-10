import asyncio
import time
import uuid
import logging
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from v2.core.database import get_db_session
from app.core.middlewares import get_current_user
from v2.modules.standards.models import Standard, Criterion, Requirement, CampusStandard, CampusRequirement
from v2.modules.evidence.models import EvidenceValidation, Evidence

logger = logging.getLogger(__name__)

def is_valid_uuid(val: str) -> bool:
    try:
        uuid.UUID(str(val))
        return True
    except ValueError:
        return False

async def ensure_standard_synced_v2(db: AsyncSession, standard_id: str) -> uuid.UUID | None:
    """
    Ensure the standard exists in v2_standards. 
    If not, sync it from the V1 Prisma database.
    Returns the V2 standard UUID if found/synced, otherwise None.
    """
    # 1. Check if it's already a valid UUID in V2
    if is_valid_uuid(standard_id):
        std_uuid = uuid.UUID(standard_id)
        stmt = select(Standard.id).where(Standard.id == std_uuid)
        res = (await db.execute(stmt)).scalar()
        if res:
            return res

    # 2. Check if the code/slug matches a V2 standard
    stmt = select(Standard.id).where(Standard.code.ilike(standard_id))
    res = (await db.execute(stmt)).scalar()
    if res:
        return res

    # 3. If not found in V2, look up in V1 Prisma database
    from app.core.db import get_db
    try:
        prisma_db = get_db()
        if not prisma_db.is_connected():
            await prisma_db.connect()
            
        standard_v1 = await prisma_db.standard.find_first(
            where={
                "OR": [
                    {"id": standard_id},
                    {"code": standard_id},
                    {"code": standard_id.upper()}
                ]
            },
            include={"criteria": True}
        )
    except Exception as exc:
        logger.error(f"Failed to query V1 standard in sync: {exc}")
        standard_v1 = None

    if not standard_v1:
        return None

    # 4. Check if standard already exists in V2 by code (in case ID was different)
    stmt = select(Standard).where(Standard.code.ilike(standard_v1.code))
    v2_std = (await db.execute(stmt)).scalars().first()

    if not v2_std:
        # Create new Standard in V2
        v2_id = uuid.UUID(standard_v1.id) if is_valid_uuid(standard_v1.id) else uuid.uuid4()
        v2_std = Standard(
            id=v2_id,
            title=standard_v1.title,
            code=standard_v1.code,
            description=standard_v1.description or "",
            weight=1.0
        )
        db.add(v2_std)
        await db.flush()

        # Sync criteria and requirements
        if standard_v1.criteria:
            for c_v1 in standard_v1.criteria:
                v2_crit_id = uuid.UUID(c_v1.id) if is_valid_uuid(c_v1.id) else uuid.uuid4()
                v2_crit = Criterion(
                    id=v2_crit_id,
                    standard_id=v2_std.id,
                    title=c_v1.title,
                    description=c_v1.description or "",
                    weight=1.0
                )
                db.add(v2_crit)
                await db.flush()

                # Add a default requirement for V2 tree display
                v2_req = Requirement(
                    id=uuid.uuid4(),
                    criterion_id=v2_crit.id,
                    title=f"Compliance check for {c_v1.title}",
                    description=f"Automatic compliance verification requirement for {c_v1.title}.",
                    weight=1.0,
                    rule_definition={
                        "operator": "AND",
                        "conditions": [
                            {"type": "confidence", "min": 0.6}
                        ]
                    }
                )
                db.add(v2_req)
                await db.flush()

        await db.commit()
        logger.info(f"Successfully synced standard {standard_v1.title} from V1 to V2.")
    else:
        # Update existing Standard in V2 if needed to prevent data drift
        std_changed = False
        if v2_std.title != standard_v1.title:
            v2_std.title = standard_v1.title
            std_changed = True
        if v2_std.description != (standard_v1.description or ""):
            v2_std.description = standard_v1.description or ""
            std_changed = True
        if v2_std.code != standard_v1.code:
            v2_std.code = standard_v1.code
            std_changed = True
        if std_changed:
            db.add(v2_std)
            await db.flush()

        # Sync/update criteria to prevent criteria drift
        if standard_v1.criteria:
            for c_v1 in standard_v1.criteria:
                v2_crit_id = uuid.UUID(c_v1.id) if is_valid_uuid(c_v1.id) else None
                stmt_crit = None
                if v2_crit_id:
                    stmt_crit = select(Criterion).where(Criterion.id == v2_crit_id)
                else:
                    stmt_crit = select(Criterion).where(
                        (Criterion.standard_id == v2_std.id) & 
                        (Criterion.title.ilike(c_v1.title))
                    )
                v2_crit = (await db.execute(stmt_crit)).scalars().first()

                if not v2_crit:
                    # Create criterion
                    v2_crit_id = v2_crit_id or uuid.uuid4()
                    v2_crit = Criterion(
                        id=v2_crit_id,
                        standard_id=v2_std.id,
                        title=c_v1.title,
                        description=c_v1.description or "",
                        weight=1.0
                    )
                    db.add(v2_crit)
                    await db.flush()

                    # Add default requirement
                    v2_req = Requirement(
                        id=uuid.uuid4(),
                        criterion_id=v2_crit.id,
                        title=f"Compliance check for {c_v1.title}",
                        description=f"Automatic compliance verification requirement for {c_v1.title}.",
                        weight=1.0,
                        rule_definition={
                            "operator": "AND",
                            "conditions": [
                                {"type": "confidence", "min": 0.6}
                            ]
                        }
                    )
                    db.add(v2_req)
                    await db.flush()
                else:
                    crit_changed = False
                    if v2_crit.title != c_v1.title:
                        v2_crit.title = c_v1.title
                        crit_changed = True
                    if v2_crit.description != (c_v1.description or ""):
                        v2_crit.description = c_v1.description or ""
                        crit_changed = True
                    if crit_changed:
                        db.add(v2_crit)
                        await db.flush()
        
        await db.commit()
    
    return v2_std.id

async def ensure_all_standards_synced_v2(db: AsyncSession):
    """
    Ensure all standards in V1 Prisma database are synced to V2.
    """
    from app.core.db import get_db
    try:
        prisma_db = get_db()
        if not prisma_db.is_connected():
            await prisma_db.connect()
        standards_v1 = await prisma_db.standard.find_many()
        for std in standards_v1:
            await ensure_standard_synced_v2(db, std.id)
    except Exception as exc:
        logger.error(f"Failed to sync all standards from V1: {exc}")

router = APIRouter(prefix="/standards", tags=["standards"])

async def get_active_campus_id(db: AsyncSession, user_id: str, campus_query: str | None = None) -> uuid.UUID:
    """Resolve the campus this caller works on.

    A campus_query is honoured only when it names a campus the caller may use.
    The app sends the V1 institution id wherever it means "my campus", and that
    id is not a campus, so it is ignored rather than used as one: using it made
    the dashboard count zero standards while the Standards Hub listed six.
    """
    from v2.modules.organizations.models import UserCampusRole, Campus

    user_uuid = uuid.UUID(str(user_id))
    role_campus = (
        await db.execute(
            select(UserCampusRole.campus_id).where(UserCampusRole.user_id == user_uuid).limit(1)
        )
    ).scalar_one_or_none()

    if campus_query:
        try:
            candidate = uuid.UUID(str(campus_query))
        except (ValueError, TypeError):
            candidate = None
        if candidate is not None:
            candidate_org = (
                await db.execute(
                    select(Campus.organization_id).where(
                        Campus.id == candidate, Campus.deleted_at.is_(None)
                    )
                )
            ).scalar_one_or_none()
            if candidate_org is not None:
                if role_campus is None:
                    return candidate
                role_org = (
                    await db.execute(
                        select(Campus.organization_id).where(Campus.id == role_campus)
                    )
                ).scalar_one_or_none()
                if role_org is None or role_org == candidate_org:
                    return candidate

    if role_campus:
        return role_campus

    stmt_fallback = select(Campus.id).where(Campus.deleted_at.is_(None)).limit(1)
    res_fallback = (await db.execute(stmt_fallback)).scalar_one_or_none()
    if res_fallback:
        return res_fallback

    raise HTTPException(status_code=404, detail="No active campus found for the institution.")


@router.get("")
async def list_standards(
    campus_id: str | None = Query(None),
    db: AsyncSession = Depends(get_db_session),
    current_user: dict = Depends(get_current_user)
):
    """
    List standards with aggregated campus readiness scores.
    """
    from v2.core.database import is_missing_schema_error
    try:
        return await _list_standards(campus_id, db, current_user)
    except Exception as exc:
        if is_missing_schema_error(exc):
            logger.warning("v2 schema not provisioned; returning an empty standards list")
            return []
        raise


_standards_sync_task: asyncio.Task | None = None
_standards_sync_started_at: float = 0.0
STANDARDS_SYNC_TTL_SECONDS = 900


async def _run_standards_sync() -> None:
    from v2.core.database import async_session_maker
    try:
        async with async_session_maker() as sync_db:
            await ensure_all_standards_synced_v2(sync_db)
    except Exception as exc:  # noqa: BLE001 - a failed refresh must not affect reads
        logger.warning("v2 standards refresh failed: %s", exc)


def _schedule_standards_sync() -> None:
    """Refresh the V1 -> V2 standards mirror off the request path.

    The sync used to run inside every standards read and cost 20-40 seconds, so
    the dashboard's own call never came back and its count sat at zero. It now
    runs at most once per TTL in the background; a read always answers from what
    is already mirrored.
    """
    global _standards_sync_task, _standards_sync_started_at
    now = time.monotonic()
    if _standards_sync_task is not None and not _standards_sync_task.done():
        return
    if now - _standards_sync_started_at < STANDARDS_SYNC_TTL_SECONDS:
        return
    _standards_sync_started_at = now
    _standards_sync_task = asyncio.create_task(_run_standards_sync())


async def _list_standards(campus_id, db: AsyncSession, current_user: dict):
    from v2.core.database import v2_schema_ready
    if not await v2_schema_ready(db):
        logger.warning("v2 schema not provisioned; returning an empty standards list")
        return []
    active_campus = await get_active_campus_id(db, current_user["id"], campus_id)

    # Mirror V1 standards only when the mirror is empty; otherwise refresh it in
    # the background so this read stays fast.
    mirrored = (await db.execute(select(Standard.id).limit(1))).scalar_one_or_none()
    if mirrored is None:
        await ensure_all_standards_synced_v2(db)
    else:
        _schedule_standards_sync()
    
    # Select all standards and their readiness scores for the active campus
    stmt = select(Standard, CampusStandard.readiness_score).outerjoin(
        CampusStandard, 
        (CampusStandard.standard_id == Standard.id) & (CampusStandard.campus_id == active_campus)
    )
    result = await db.execute(stmt)
    
    standards_list = []
    for std, score in result.all():
        standards_list.append({
            "id": str(std.id),
            "title": std.title,
            "code": std.code,
            "description": std.description,
            "weight": std.weight,
            "readiness_score": score or 0.0,
            "isPublic": True, # Match frontend expectation
            "criteriaCount": 0 # Populated next
        })
        
    # Get criteria counts
    for std_data in standards_list:
        crit_stmt = select(Criterion.id).where(Criterion.standard_id == uuid.UUID(std_data["id"]))
        crits = (await db.execute(crit_stmt)).scalars().all()
        std_data["criteriaCount"] = len(crits)
        
    return standards_list


@router.get("/{standard_id}/tree")
async def get_standard_tree(
    standard_id: str,
    campus_id: str | None = Query(None),
    db: AsyncSession = Depends(get_db_session),
    current_user: dict = Depends(get_current_user)
):
    """
    Get standard criteria & requirement hierarchy tree with status tracking and linked evidence.
    """
    active_campus = await get_active_campus_id(db, current_user["id"], campus_id)
    
    # Auto-sync standard from V1 if it does not exist in V2
    resolved_id = await ensure_standard_synced_v2(db, standard_id)
    if resolved_id:
        std_filter = Standard.id == resolved_id
    else:
        # Fallback to original logic
        try:
            std_uuid = uuid.UUID(standard_id)
            std_filter = Standard.id == std_uuid
        except ValueError:
            std_filter = Standard.code.ilike(standard_id)
    
    # 1. Fetch standard & campus readiness score
    std_stmt = select(Standard, CampusStandard.readiness_score).outerjoin(
        CampusStandard, 
        (CampusStandard.standard_id == Standard.id) & (CampusStandard.campus_id == active_campus)
    ).where(std_filter)
    std_res = (await db.execute(std_stmt)).first()
    if not std_res:
        raise HTTPException(status_code=404, detail="Standard not found")

        
    std, readiness_score = std_res
    resolved_std_uuid = std.id
    
    # 2. Fetch criteria under this standard
    crit_stmt = select(Criterion).where(Criterion.standard_id == resolved_std_uuid)
    criteria = (await db.execute(crit_stmt)).scalars().all()
    
    criteria_list = []
    for crit in criteria:
        # Fetch requirements for each criterion
        req_stmt = select(Requirement).where(Requirement.criterion_id == crit.id)
        requirements = (await db.execute(req_stmt)).scalars().all()
        
        req_ids = [r.id for r in requirements]
        
        # Fetch campus status mapping for requirements
        campus_reqs_list = []
        if req_ids:
            camp_reqs_stmt = select(CampusRequirement).where(
                CampusRequirement.campus_id == active_campus,
                CampusRequirement.requirement_id.in_(req_ids)
            )
            campus_reqs_list = (await db.execute(camp_reqs_stmt)).scalars().all()
            
        camp_req_map = {cr.requirement_id: cr for cr in campus_reqs_list}
        
        # Fetch validation and evidence mappings for requirements
        validations_list = []
        if req_ids:
            val_stmt = select(EvidenceValidation, Evidence).join(
                Evidence, Evidence.id == EvidenceValidation.evidence_id
            ).where(EvidenceValidation.requirement_id.in_(req_ids))
            validations_list = (await db.execute(val_stmt)).all()
            
        val_map = {}
        for val, ev in validations_list:
            if val.requirement_id not in val_map:
                val_map[val.requirement_id] = []
            val_map[val.requirement_id].append({
                "id": str(ev.id),
                "filename": ev.filename,
                "status": ev.status,
                "validation_status": val.status,
                "confidence": val.confidence,
                "decision": val.status,
                "explainability_metadata": val.explainability_metadata
            })
            
        reqs_data = []
        for req in requirements:
            camp_req = camp_req_map.get(req.id)
            linked_ev = val_map.get(req.id, [])
            
            # Extract gaps from validation explainability metadata
            gaps = []
            for ev_val in linked_ev:
                meta = ev_val["explainability_metadata"]
                if "explanations" in meta:
                    # Collect warnings/gaps
                    exps = meta["explanations"]
                    if isinstance(exps, list):
                        gaps.extend([e for e in exps if "below" in e.lower() or "missing" in e.lower() or "failed" in e.lower()])
            
            reqs_data.append({
                "id": str(req.id),
                "title": req.title,
                "description": req.description,
                "weight": req.weight,
                "rule_definition": req.rule_definition,
                "status": camp_req.status if camp_req else "NOT_ASSESSED",
                "score": camp_req.score if camp_req else 0.0,
                "linked_evidence": linked_ev,
                "gaps": list(set(gaps))
            })
            
        # Calculate aggregate criterion score for display
        crit_weighted_sum = sum(r["score"] * r["weight"] for r in reqs_data)
        crit_weight_sum = sum(r["weight"] for r in reqs_data)
        crit_score = (crit_weighted_sum / crit_weight_sum) if crit_weight_sum > 0 else 0.0
        
        criteria_list.append({
            "id": str(crit.id),
            "title": crit.title,
            "description": crit.description,
            "weight": crit.weight,
            "score": round(crit_score, 4),
            "requirements": reqs_data
        })
        
    return {
        "id": str(std.id),
        "title": std.title,
        "code": std.code,
        "description": std.description,
        "weight": std.weight,
        "readiness_score": readiness_score or 0.0,
        "criteria": criteria_list
    }

import uuid
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List, Any

from v2.core.database import get_db_session
from app.core.middlewares import get_current_user
from v2.modules.horus_operations.models import V2HorusActionLog, V2MockAudit, V2HorusBriefing
from v2.modules.horus_operations.mock_audit import MockAuditService
from v2.modules.horus_operations.briefing import BriefingService

import logging
logger = logging.getLogger(__name__)

router = APIRouter(prefix="/horus", tags=["Horus Operations"])

def verify_campus_isolation(campus_id: uuid.UUID, current_user: dict):
    user_campus_id = current_user.get("institutionId")
    if user_campus_id and uuid.UUID(str(user_campus_id)) != campus_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied. Campus ID does not match user institution boundary."
        )

@router.get("/action-logs")
async def get_action_logs(
    campus_id: uuid.UUID, 
    limit: int = 50, 
    db: AsyncSession = Depends(get_db_session),
    current_user: dict = Depends(get_current_user)
):
    verify_campus_isolation(campus_id, current_user)
    
    stmt = select(V2HorusActionLog).where(V2HorusActionLog.campus_id == campus_id).order_by(V2HorusActionLog.created_at.desc()).limit(limit)
    logs = (await db.execute(stmt)).scalars().all()
    
    return [
        {
            "id": str(log.id),
            "triggering_event": log.triggering_event,
            "reasoning_summary": log.reasoning_summary,
            "recommended_action": log.recommended_action,
            "executed_action": log.executed_action,
            "confidence_score": log.confidence_score,
            "policy_result": log.policy_result,
            "execution_status": log.execution_status,
            "created_at": log.created_at.isoformat()
        } for log in logs
    ]

async def resolve_campus_for_caller(db: AsyncSession, campus_id: uuid.UUID, current_user: dict) -> uuid.UUID:
    """Return the campus this request may act on.

    The app sends the V1 institution id wherever it means "my campus", so that
    value is resolved to the caller's real campus instead of being rejected.
    Any other campus must belong to the caller's institution.
    """
    institution_id = current_user.get("institutionId")
    if not institution_id:
        return campus_id
    from v2.modules.organizations.models import Campus
    institution_uuid = uuid.UUID(str(institution_id))

    if campus_id == institution_uuid:
        from v2.modules.standards.router import get_active_campus_id
        return await get_active_campus_id(db, current_user["id"], None)

    stmt = select(Campus.id).where(
        Campus.id == campus_id,
        Campus.organization_id == institution_uuid,
    )
    if (await db.execute(stmt)).scalar_one_or_none() is None:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied. Campus ID does not match user institution boundary.",
        )
    return campus_id


@router.get("/briefings/latest")
async def get_latest_briefing(
    campus_id: uuid.UUID | None = None, 
    db: AsyncSession = Depends(get_db_session),
    current_user: dict = Depends(get_current_user)
):
    if campus_id is None:
        from v2.modules.standards.router import get_active_campus_id
        campus_id = await get_active_campus_id(db, current_user["id"], None)
    campus_id = await resolve_campus_for_caller(db, campus_id, current_user)
    
    today = datetime.utcnow().date()
    from v2.core.database import is_missing_schema_error
    try:
        briefing = await BriefingService.get_or_generate_daily_briefing(db, campus_id, today)
    except Exception as exc:
        if is_missing_schema_error(exc):
            logger.warning("v2 schema not provisioned; returning an empty briefing")
            return {"id": None, "date": today.isoformat(), "summary_content": ""}
        raise
    return {
        "id": str(briefing.id),
        "date": briefing.date.isoformat(),
        "summary_content": briefing.summary_content
    }

@router.post("/mock-audits", status_code=status.HTTP_202_ACCEPTED)
async def trigger_mock_audit(
    payload: dict, 
    db: AsyncSession = Depends(get_db_session),
    current_user: dict = Depends(get_current_user)
):
    campus_id = uuid.UUID(payload.get("campus_id"))
    verify_campus_isolation(campus_id, current_user)
    
    standard_id = uuid.UUID(payload.get("standard_id"))
    audit = await MockAuditService.initiate_mock_audit(db, campus_id, standard_id)
    return {"message": "Mock audit triggered", "audit_id": str(audit.id)}

@router.get("/mock-audits/{audit_id}")
async def get_mock_audit_status(
    audit_id: uuid.UUID, 
    db: AsyncSession = Depends(get_db_session),
    current_user: dict = Depends(get_current_user)
):
    audit = await MockAuditService.get_mock_audit(db, audit_id)
    if not audit:
        raise HTTPException(status_code=404, detail="Mock audit not found")
        
    verify_campus_isolation(audit.campus_id, current_user)
        
    return {
        "id": str(audit.id),
        "status": audit.simulation_status,
        "report_payload": audit.report_payload,
        "created_at": audit.created_at.isoformat()
    }


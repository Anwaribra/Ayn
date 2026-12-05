"""Dashboard service - Live Data Refactor."""
import asyncio
from fastapi import HTTPException, status
from typing import List, Dict, Any
from app.core.db import get_db
from app.dashboard.models import DashboardMetricsResponse
from app.activity.service import ActivityService
from app.notifications.service import NotificationService
from app.evidence.models import EvidenceResponse
from app.core.redis import redis_client
from app.compliance.alignment_metrics import (
    count_distinct_criteria_with_evidence,
    institution_evidence_visibility_filter,
)
import logging
from datetime import datetime
import json

logger = logging.getLogger(__name__)

async def _zero() -> int:
    return 0


async def _no_rows() -> list:
    return []


class DashboardService:
    """Service for dashboard analytics business logic."""
    
    @staticmethod
    async def get_metrics(current_user: dict) -> DashboardMetricsResponse:
        """Get dashboard metrics based on user scope with live data."""
        db = get_db()
        try:
            is_admin = current_user["role"] == "ADMIN"
            user_id = current_user["id"]
            institution_id = current_user.get("institutionId")
            
            # --- 1. Basic Metrics ---
            cache_key = f"dashboard_metrics_counts:{'admin' if is_admin else institution_id or user_id}"
            counts_cache = None
            if redis_client.enabled:
                counts_cache = await redis_client.aget(cache_key)

            if counts_cache:
                counts = json.loads(counts_cache)
                evidence_count = counts.get("evidence_count", 0)
                total_gap_analyses = counts.get("total_gap_analyses", 0)
                aligned_criteria_count = counts.get("aligned_criteria_count", 0)
                total_criteria = counts.get("total_criteria", 0)
            else:
                if is_admin:
                    evidence_count, total_gap_analyses, total_criteria, aligned_criteria_count = await asyncio.gather(
                        db.evidence.count(),
                        db.gapanalysis.count(),
                        db.criterion.count(),
                        count_distinct_criteria_with_evidence(db, evidence_where=None),
                    )
                else:
                    evidence_count, total_gap_analyses, institution_standards = await asyncio.gather(
                        db.evidence.count(where={"uploadedById": user_id}),
                        db.gapanalysis.count(where={"institutionId": institution_id}) if institution_id else _zero(),
                        db.institutionstandard.find_many(where={"institutionId": institution_id}) if institution_id else _no_rows(),
                    )

                    # Aligned criteria for this institution
                    if institution_id:
                        standard_ids = [s.standardId for s in institution_standards]
                        total_criteria, inst_members = await asyncio.gather(
                            db.criterion.count(where={"standardId": {"in": standard_ids}}) if standard_ids else _zero(),
                            db.user.find_many(where={"institutionId": institution_id}),
                        )
                        member_ids = [u.id for u in inst_members]
                        ev_scope = institution_evidence_visibility_filter(
                            institution_id, user_id, member_ids
                        )
                        aligned_criteria_count = await count_distinct_criteria_with_evidence(
                            db, evidence_where=ev_scope
                        )
                    else:
                        total_criteria = 0
                        aligned_criteria_count = 0

                if redis_client.enabled:
                    await redis_client.aset(
                        cache_key,
                        json.dumps({
                            "evidence_count": evidence_count,
                            "total_gap_analyses": total_gap_analyses,
                            "aligned_criteria_count": aligned_criteria_count,
                            "total_criteria": total_criteria,
                        }),
                        ex=120,
                    )

            criteria_based_pct = (
                round((aligned_criteria_count / total_criteria) * 100, 2) if total_criteria > 0 else 0.0
            )
            alignment_percentage = criteria_based_pct

            # When criteria coverage is 0% or no criteria are linked to the institution yet,
            # fall back to recent gap-analysis overall scores so-readiness isn't stuck at 0%.
            if (
                total_gap_analyses > 0
                and not is_admin
                and institution_id
                and (criteria_based_pct < 0.01 or total_criteria == 0)
            ):
                recent_ga = await db.gapanalysis.find_many(
                    where={"institutionId": institution_id},
                    order={"createdAt": "desc"},
                    take=25,
                )
                if recent_ga:
                    avg_gap = sum(float(r.overallScore) for r in recent_ga) / len(recent_ga)
                    alignment_percentage = round(max(0.0, min(100.0, avg_gap)), 2)

            # Record in platform state for Horus and other consumers
            try:
                from app.platform_state.service import StateService
                state_service = StateService(db)
                # Recording the score is bookkeeping for Horus, not part of this answer:
                # let it finish in the background instead of holding the response open.
                state_task = asyncio.create_task(state_service.record_metric_update(
                    user_id=user_id,
                    metric_id=f"compliance_score_{user_id}",
                    name="Compliance Alignment Score",
                    value=alignment_percentage,
                    source_module="dashboard"
                ))
                try:
                    await asyncio.wait_for(asyncio.shield(state_task), timeout=1.5)
                except asyncio.TimeoutError:
                    pass
            except Exception as se:
                logger.error(f"Failed to update platform state metric: {se}")
            
            # --- 2. Live Data Fetches (parallelized) ---
            recent_evidence, recent_analyses, recent_activities, unread_count = await asyncio.gather(
                db.evidence.find_many(
                    where={} if is_admin else {"uploadedById": user_id},
                    take=5,
                    order={"createdAt": "desc"}
                ),
                db.gapanalysis.find_many(
                    where={} if is_admin else {"institutionId": institution_id} if institution_id else {"id": "none"},
                    take=5,
                    order={"createdAt": "desc"},
                    include={"standard": True}
                ),
                ActivityService.get_recent_activities(user_id, limit=10),
                NotificationService.get_unread_count(user_id),
            )
            
            # Recent Scores
            recent_scores = []
            for ana in recent_analyses:
                recent_scores.append({
                    "standard": ana.standard.title if ana.standard else "General",
                    "score": ana.overallScore,
                    "date": ana.createdAt.isoformat()
                })

            return DashboardMetricsResponse(
                alignedCriteriaCount=aligned_criteria_count,
                evidenceCount=evidence_count,
                alignmentPercentage=alignment_percentage,
                totalGapAnalyses=total_gap_analyses,
                recentEvidence=recent_evidence,
                recentAnalyses=recent_analyses,
                recentActivities=recent_activities,
                unreadNotificationsCount=unread_count,
                recentScores=recent_scores
            )
        except Exception as e:
            logger.error(f"Error fetching dashboard metrics: {e}")
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=f"Failed to fetch dashboard metrics: {str(e)}")

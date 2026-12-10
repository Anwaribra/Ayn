from fastapi import APIRouter, FastAPI

from v2.modules.evidence.router import router as evidence_router
from v2.modules.notifications.router import router as notifications_router
from v2.modules.standards.router import router as standards_router
from v2.modules.tasks.router import router as tasks_router
from v2.modules.validation.router import router as validation_router
from v2.modules.horus_operations.router import router as horus_operations_router
from v2.modules.admin.router import router as admin_router

v2_router = APIRouter(prefix="/v2")
v2_router.include_router(evidence_router)
v2_router.include_router(notifications_router)
v2_router.include_router(standards_router)
v2_router.include_router(tasks_router)
v2_router.include_router(validation_router)
v2_router.include_router(horus_operations_router)
v2_router.include_router(admin_router)

@v2_router.get("/health")
async def health_check():
    """Liveness plus a real database probe, so a broken v2 data layer is visible
    from the outside instead of surfacing as a 500 on every v2 route."""
    import re
    from sqlalchemy import text
    from v2.core.database import engine

    def scrub(message: str) -> str:
        return re.sub(r"://[^@\s]+@", "://<redacted>@", message)[:220]

    db = {"ok": False}
    expected = [
        "v2_standards", "v2_criteria", "v2_requirements", "v2_campus_standards",
        "v2_campus_requirements", "v2_evidence", "v2_evidence_validations",
        "v2_tasks", "v2_risks", "v2_horus_briefings", "v2_horus_action_logs",
        "v2_organizations", "v2_campuses", "v2_user_campus_roles",
    ]
    try:
        async with engine.connect() as conn:
            await conn.execute(text("SELECT 1"))
            present = set(
                (await conn.execute(text(
                    "SELECT table_name FROM information_schema.tables WHERE table_schema = current_schema()"
                ))).scalars().all()
            )
        db = {"ok": True, "missing_tables": [t for t in expected if t not in present],
              "table_count": len(present)}
    except Exception as exc:
        db = {"ok": False, "error": type(exc).__name__, "detail": scrub(str(exc))}

    return {"status": "ok", "message": "V2 Backend is running", "db": db}

def create_v2_app() -> FastAPI:
    app = FastAPI(title="Ayn V2 Architecture", version="2.0.0")
    app.include_router(v2_router)
    return app

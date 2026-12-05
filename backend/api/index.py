"""Vercel entrypoint. Exposes the FastAPI app from main.py."""
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# The generated Prisma client is vendored so it ships with the function.
sys.path.insert(0, os.path.join(ROOT, "vendor"))
sys.path.insert(0, ROOT)

_engine = os.path.join(ROOT, "vendor", "engines", "query-engine-rhel-openssl-3.0.x")
if os.path.exists(_engine) and not os.environ.get("PRISMA_QUERY_ENGINE_BINARY"):
    try:
        os.chmod(_engine, 0o755)
    except OSError:
        pass
    os.environ["PRISMA_QUERY_ENGINE_BINARY"] = _engine

from main import app  # noqa: E402,F401

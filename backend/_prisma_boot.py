"""Make the vendored, pre-generated Prisma client win over the stock package.

Imported first by main.py. On Vercel the installed `prisma` package has no
generated client, so we put vendor/ first on sys.path and point the client
at the bundled query engine.
"""
import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
VENDOR = os.path.join(ROOT, "vendor")

if os.path.isdir(os.path.join(VENDOR, "prisma")):
    if VENDOR in sys.path:
        sys.path.remove(VENDOR)
    sys.path.insert(0, VENDOR)
    for name in [m for m in sys.modules if m == "prisma" or m.startswith("prisma.")]:
        del sys.modules[name]
    engine = os.path.join(VENDOR, "engines", "query-engine-rhel-openssl-3.0.x")
    if os.path.exists(engine) and not os.environ.get("PRISMA_QUERY_ENGINE_BINARY") and sys.platform == "linux" and os.path.exists("/var/task"):
        try:
            os.chmod(engine, 0o755)
        except OSError:
            pass
        os.environ["PRISMA_QUERY_ENGINE_BINARY"] = engine

import { NextResponse, type NextRequest } from "next/server"

/** Vercel requires rewrite destinations to start with /, http://, or https:// */
function normalizeBackendUrl(raw: string | undefined) {
  const fallback = "http://127.0.0.1:8000"
  if (!raw || typeof raw !== "string") return fallback
  const trimmed = raw.trim().replace(/\/+$/, "")
  if (!trimmed) return fallback
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed
  return `https://${trimmed}`
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Proxy API traffic here rather than through the config rewrite: with
  // trailingSlash: true the router answers /api/... with a 308 to /api/.../
  // before a config rewrite can run, which costs a round trip on every call.
  // Middleware runs first, so the request goes straight to the backend.
  if (pathname.startsWith("/api/")) {
    const backendUrl = normalizeBackendUrl(
      process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL
    )
    return NextResponse.rewrite(new URL(`${pathname}${request.nextUrl.search}`, backendUrl))
  }

  if (pathname === "/platform") {
    return NextResponse.redirect(new URL("/platform/dashboard", request.url))
  }

  // trailingSlash is on, but skipTrailingSlashRedirect is set in next.config so
  // the router stops answering /api/... with a 308 before middleware can proxy it.
  // Keep the same canon here for pages: anything without a file extension gets
  // one 308 to its trailing-slash URL, and files are served as they are.
  const isFile = /\.[a-zA-Z0-9]+$/.test(pathname)
  if (pathname !== "/" && !pathname.endsWith("/") && !isFile) {
    // Build the target from a plain URL: NextURL re-normalises a cloned pathname
    // back to the slashless form, which would loop against this same rule.
    return NextResponse.redirect(new URL(`${pathname}/${request.nextUrl.search}`, request.url), 308)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|_vercel|favicon.ico|icon.png|apple-icon.png|robots.txt|sitemap.xml).*)"],
}

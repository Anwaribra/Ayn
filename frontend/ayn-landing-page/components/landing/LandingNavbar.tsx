"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Brain,
  CalendarDays,
  ChevronDown,
  FileCheck,
  Home,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  Microscope,
  Scale,
  Shield,
  Workflow,
  X,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAuth } from "@/lib/auth-context"
import { cn } from "@/lib/utils"

/**
 * Ayn public navbar.
 *
 * One bar, identical on every public page and in both themes: same height,
 * same spacing, same states. The surface is liquid glass (blur + saturation
 * over a base opaque enough that the page never reads through it) and the only
 * accent is Thinker blue. There is no black in the bar.
 */

type NavItem = { label: string; href: string; key: string }

const MAIN_NAV: NavItem[] = [
  { label: "Home", href: "/#main-content", key: "home" },
  { label: "Horus", href: "/#horus-intelligence", key: "horus" },
  { label: "Pricing", href: "/pricing", key: "pricing" },
  { label: "About", href: "/#about", key: "about" },
  { label: "FAQ", href: "/#landing-faq", key: "faq" },
]

const PRODUCT_NAV: NavItem[] = [
  { label: "Features", href: "/#features", key: "features" },
  { label: "How it works", href: "/#how-it-works", key: "how" },
  { label: "Evidence Vault", href: "/#evidence-vault", key: "vault" },
  { label: "Gap Analysis", href: "/#gap-analysis", key: "analysis" },
  { label: "Standards Hub", href: "/#standards", key: "standards" },
  { label: "Security", href: "/#security", key: "security" },
]

const PRODUCT_ICONS: Record<string, typeof Layers> = {
  features: Layers,
  how: Workflow,
  vault: FileCheck,
  analysis: Microscope,
  standards: Scale,
  security: Shield,
}

function getInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "A"
  )
}

export function LandingNavbar({
  onOpenDemo,
}: {
  onOpenDemo?: (type: "demo" | "pricing") => void
}) {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const [isCompact, setIsCompact] = useState(false)
  const [dockVisible, setDockVisible] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [menuOpen, setMenuOpen] = useState(false)
  const isScrollingRef = useRef(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    // The dock sits over the page, so it steps out of the way while the page
    // scrolls down and comes back on the way up or when the page settles.
    const onScroll = () => {
      const y = window.scrollY
      setIsCompact(y > 24)
      const delta = y - lastScrollY.current
      if (Math.abs(delta) > 6) {
        // Only after the hero, and only on the way back up: the dock never sits
        // over the first viewport and never covers copy while you read down.
        setDockVisible(delta < 0 && y > 600)
        lastScrollY.current = y
      }
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [menuOpen])

  useEffect(() => {
    if (pathname !== "/") return

    const handleScrollSpy = () => {
      if (isScrollingRef.current) return

      if (window.scrollY < 100) {
        setActiveSection("home")
        return
      }

      const scrolledToBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120
      if (scrolledToBottom) {
        setActiveSection("faq")
        return
      }

      const sections = [
        { id: "main-content", key: "home" },
        { id: "horus-intelligence", key: "horus" },
        { id: "features", key: "features" },
        { id: "how-it-works", key: "how" },
        { id: "about", key: "about" },
        { id: "landing-faq", key: "faq" },
      ]

      let current = "home"
      for (const section of sections) {
        const element = document.getElementById(section.id)
        if (!element) continue
        const top = element.getBoundingClientRect().top + window.scrollY
        if (window.scrollY + window.innerHeight / 2.5 >= top) current = section.key
      }
      setActiveSection(current)
    }

    handleScrollSpy()
    window.addEventListener("scroll", handleScrollSpy, { passive: true })
    return () => window.removeEventListener("scroll", handleScrollSpy)
  }, [pathname])

  const openDemo = () => {
    setMenuOpen(false)
    if (onOpenDemo) onOpenDemo("demo")
    else window.location.href = "/"
  }

  const scrollToSection = (id: string, key: string) => {
    setActiveSection(key)
    setMenuOpen(false)
    isScrollingRef.current = true

    if (pathname !== "/") {
      window.location.href = `/#${id}`
      return
    }

    const element = document.getElementById(id)
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100
      window.scrollTo({ top: y, behavior: "smooth" })
    }

    window.setTimeout(() => {
      isScrollingRef.current = false
    }, 1000)
  }

  const handleLogout = async () => {
    await logout()
    window.location.href = "/"
  }

  const isActive = (key: string) => {
    if (key === "pricing") return pathname === "/pricing" || pathname.startsWith("/pricing/")
    if (key === "faq") {
      return (
        pathname === "/faq" ||
        pathname.startsWith("/faq/") ||
        (pathname === "/" && activeSection === "faq")
      )
    }
    if (pathname !== "/") return false
    return activeSection === key
  }

  const isProductActive = PRODUCT_NAV.some((item) => isActive(item.key))

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    key: string,
  ) => {
    if (!href.startsWith("/#") || pathname !== "/") return
    event.preventDefault()
    scrollToSection(href.slice(2), key)
  }

  const renderNavLink = (item: NavItem) => (
    <Link
      key={item.key}
      href={item.href}
      className="ayn-nav-link"
      data-active={isActive(item.key)}
      aria-current={isActive(item.key) ? "page" : undefined}
      onClick={(event) => handleNavClick(event, item.href, item.key)}
    >
      {item.label}
    </Link>
  )

  const actions = user ? (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button type="button" className="ayn-nav-ghost gap-2" aria-label="Account menu">
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold"
              style={{ background: "var(--nav-blue-wash)", color: "var(--nav-blue-ink)" }}
            >
              {getInitials(user.name || user.email)}
            </span>
            <ChevronDown className="h-3.5 w-3.5 opacity-70" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="ayn-nav-panel w-56" sideOffset={10}>
          <DropdownMenuLabel className="font-normal">
            <p className="truncate text-[13px] font-medium">{user.name}</p>
            <p className="truncate text-[11px] opacity-60">{user.email}</p>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/platform/dashboard" className="ayn-nav-panel-item cursor-pointer">
              <LayoutDashboard className="h-4 w-4" /> Go to Platform
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout} className="ayn-nav-panel-item cursor-pointer">
            <LogOut className="h-4 w-4" /> Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Link href="/platform/dashboard" className="ayn-nav-cta">
        Dashboard
      </Link>
    </>
  ) : (
    <>
      <Link href="/login" className="ayn-nav-ghost">
        Log in
      </Link>
      <button type="button" onClick={openDemo} className="ayn-nav-cta">
        Book Demo
      </button>
    </>
  )

  return (
    <>
      <header className="ayn-nav-shell">
        <div className="relative w-full max-w-[1040px]">
          <div className="ayn-nav-bar ayn-nav-glass" data-compact={isCompact}>
            {/* Wordmark */}
            <Link href="/" aria-label="Ayn home" className="ayn-nav-wordmark pl-3">
              Ayn<span>.</span>
            </Link>

            {/* Desktop links */}
            <nav className="hidden min-w-0 justify-center lg:flex" aria-label="Main">
              <div className="ayn-nav-group">
                {MAIN_NAV.slice(0, 2).map(renderNavLink)}

                <DropdownMenu>
                  <DropdownMenuTrigger
                    className={cn("ayn-nav-link gap-1")}
                    data-active={isProductActive}
                  >
                    Product
                    <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-70" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="center"
                    sideOffset={14}
                    className="ayn-nav-panel min-w-[12rem] p-1.5"
                  >
                    <DropdownMenuLabel className="px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] opacity-55">
                      Explore
                    </DropdownMenuLabel>
                    {PRODUCT_NAV.map((item) => {
                      const Icon = PRODUCT_ICONS[item.key] ?? Layers
                      return (
                        <DropdownMenuItem key={item.key} asChild className="p-0 focus:bg-transparent">
                          <Link
                            href={item.href}
                            className="ayn-nav-panel-item cursor-pointer"
                            data-active={isActive(item.key)}
                            onClick={(event) => handleNavClick(event, item.href, item.key)}
                          >
                            <Icon className="h-4 w-4 shrink-0 opacity-80" />
                            {item.label}
                          </Link>
                        </DropdownMenuItem>
                      )
                    })}
                  </DropdownMenuContent>
                </DropdownMenu>

                {MAIN_NAV.slice(2).map(renderNavLink)}
              </div>
            </nav>

            {/* Actions */}
            <div className="flex items-center justify-end gap-1.5">
              <div className="hidden items-center gap-1.5 md:flex">{actions}</div>
              <button
                type="button"
                className="ayn-nav-icon ayn-nav-mobile-trigger"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
              </button>
            </div>
          </div>

          {/* Mobile sheet */}
          {menuOpen && (
            <div className="ayn-nav-panel absolute inset-x-0 top-[calc(100%+8px)] p-2 md:hidden">
              <nav aria-label="Mobile">
                {MAIN_NAV.map((item) => (
                  <Link
                    key={item.key}
                    href={item.href}
                    className="ayn-nav-panel-item"
                    data-active={isActive(item.key)}
                    onClick={(event) => handleNavClick(event, item.href, item.key)}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="my-1.5 h-px" style={{ background: "var(--nav-line)" }} />
                {PRODUCT_NAV.map((item) => {
                  const Icon = PRODUCT_ICONS[item.key] ?? Layers
                  return (
                    <Link
                      key={item.key}
                      href={item.href}
                      className="ayn-nav-panel-item"
                      data-active={isActive(item.key)}
                      onClick={(event) => handleNavClick(event, item.href, item.key)}
                    >
                      <Icon className="h-4 w-4 shrink-0 opacity-80" />
                      {item.label}
                    </Link>
                  )
                })}
                <div className="my-1.5 h-px" style={{ background: "var(--nav-line)" }} />
                {user ? (
                  <Link href="/platform/dashboard" className="ayn-nav-panel-item">
                    <LayoutDashboard className="h-4 w-4 shrink-0 opacity-80" /> Dashboard
                  </Link>
                ) : (
                  <Link href="/login" className="ayn-nav-panel-item">
                    <LogInIcon /> Log in
                  </Link>
                )}
              </nav>
              <button type="button" onClick={openDemo} className="ayn-nav-cta mt-2 w-full">
                <CalendarDays className="h-4 w-4" /> Book Demo
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Mobile dock, home page only: every tab has somewhere to go. */}
      {pathname === "/" && (
        <div
          className="ayn-nav-dock ayn-nav-glass"
          role="navigation"
          aria-label="Sections"
          aria-hidden={!dockVisible}
          style={{
            transform: dockVisible
              ? "translateX(-50%) translateY(0)"
              : "translateX(-50%) translateY(140%)",
            opacity: dockVisible ? 1 : 0,
            pointerEvents: dockVisible ? "auto" : "none",
            transition: "transform 240ms ease, opacity 200ms ease",
          }}
        >
          {[
            { icon: Home, key: "home", label: "Home", id: "main-content" },
            { icon: Brain, key: "horus", label: "Horus", id: "horus-intelligence" },
            { icon: Layers, key: "features", label: "Features", id: "features" },
            { icon: Workflow, key: "how", label: "How", id: "how-it-works" },
          ].map(({ icon: Icon, key, label, id }) => (
            <button
              key={key}
              type="button"
              className="ayn-nav-dock-tab"
              data-active={activeSection === key}
              aria-label={label}
              onClick={() => scrollToSection(id, key)}
            >
              <Icon className="h-[18px] w-[18px]" />
            </button>
          ))}
          <div className="mx-0.5 h-6 w-px" style={{ background: "var(--nav-line)" }} aria-hidden />
          <button
            type="button"
            className="ayn-nav-dock-tab"
            aria-label="Book a demo"
            onClick={openDemo}
            style={{ color: "var(--nav-blue-ink)" }}
          >
            <CalendarDays className="h-[18px] w-[18px]" />
          </button>
        </div>
      )}
    </>
  )
}

function LogInIcon() {
  return <LogOut className="h-4 w-4 shrink-0 rotate-180 opacity-80" />
}

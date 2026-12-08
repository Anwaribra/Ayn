"use client"

import { useRef, useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AynLogo } from "@/components/ayn-logo"
import { useUiLanguage } from "@/lib/ui-language-context"
import { motion, AnimatePresence } from "framer-motion"

import { Menu, X, LogOut, LogIn, LayoutDashboard, ChevronDown, ArrowRight, Home, Sparkles, Calendar, Brain, HelpCircle, Layers, CalendarDays, CreditCard, Workflow, FileCheck, Microscope, Scale, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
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
import { useT } from "@/lib/landing-i18n"

function getInitials(name: string): string {
  return name.trim().split(/\s+/).map((n) => n[0]).join("").slice(0, 2).toUpperCase()
}

export function LandingNavbar({
  onOpenDemo,
}: {
  onOpenDemo?: (type: "demo" | "pricing") => void
}) {
  const { isArabic } = useUiLanguage()
  // The bar steps aside while the footer is on screen, then comes back.
  const [footerInView, setFooterInView] = useState(false)
  useEffect(() => {
    // The footer is dynamically imported, so it may not exist at mount.
    let io: IntersectionObserver | null = null
    let tries = 0
    let timer: ReturnType<typeof setTimeout> | null = null
    const attach = () => {
      const footer = document.querySelector("footer")
      if (!footer) {
        if (tries++ < 40) timer = setTimeout(attach, 250)
        return
      }
      io = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting), {
        rootMargin: "0px 0px -12% 0px",
      })
      io.observe(footer)
    }
    attach()
    return () => {
      if (timer) clearTimeout(timer)
      io?.disconnect()
    }
  }, [])
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const [isOverDark, setIsOverDark] = useState(false)
  const [isCompact, setIsCompact] = useState(false)
  const [activeSection, setActiveSection] = useState<string>("home")
  const isScrollingRef = useRef(false)

  useEffect(() => {
    const onScroll = () => {
      setIsCompact(window.scrollY > 72)
      const darkSections = Array.from(document.querySelectorAll('[data-section-theme="dark"]'))

      // Sample the navbar's whole height, not one line through the middle. The
      // navbar is 20px down and about 56px tall, so a single sample at 32px said
      // "light" while the lower half was already over a dark section, and the
      // labels went dark-on-dark across the transition.
      const sampleYs = [26, 44, 62, 78]
      let darkHits = 0
      sampleYs.forEach((y) => {
        if (darkSections.some((s) => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom >= y })) {
          darkHits += 1
        }
      })

      setIsOverDark(darkHits * 2 > sampleYs.length)
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  useEffect(() => {
    if (pathname !== "/") return

    const handleScrollSpy = () => {
      if (isScrollingRef.current) return

      if (window.scrollY < 100) {
        setActiveSection("home")
        return
      }

      const scrolledToBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120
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

      let currentSection = "home"
      for (const section of sections) {
        const el = document.getElementById(section.id)
        if (el) {
          const rect = el.getBoundingClientRect()
          const absoluteTop = rect.top + window.scrollY
          if (window.scrollY + window.innerHeight / 2.5 >= absoluteTop) {
            currentSection = section.key
          }
        }
      }
      setActiveSection(currentSection)
    }

    handleScrollSpy()
    window.addEventListener("scroll", handleScrollSpy, { passive: true })
    return () => window.removeEventListener("scroll", handleScrollSpy)
  }, [pathname])

  const handleLogout = async () => { await logout(); window.location.href = "/" }

  const openDemo = () => {
    if (onOpenDemo) onOpenDemo("demo")
    else window.location.href = "/"
  }

  const scrollToSection = (id: string, key: string) => {
    setActiveSection(key)
    isScrollingRef.current = true

    if (pathname !== "/") {
      window.location.href = `/#${id}`
      return
    }

    const el = document.getElementById(id)
    if (el) {
      const yOffset = -100 // Adjust this value to offset the sticky header
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset
      window.scrollTo({ top: y, behavior: "smooth" })
    }

    setTimeout(() => {
      isScrollingRef.current = false
    }, 1000)
  }

  const demoBtnClass = (overDark: boolean) =>
    cn(
      "inline-flex items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:scale-[1.02]",
      overDark
        ? "sheen-blue-soft border-white/25 text-primary-foreground hover:brightness-110 shadow-[0_0_24px_rgba(0,122,255,0.35)]"
        : "sheen-blue-soft border-primary/40 text-primary-foreground hover:brightness-110 shadow-[0_4px_20px_-6px_rgba(0,122,255,0.55)]",
    )

  const faqNavHref = pathname === "/" ? "/#landing-faq" : "/faq/"

  type NavLinkItem = {
    label: string
    href: string
    key: string
  }

  const t = useT()

  const mainNavItems: NavLinkItem[] = [
    { label: t("Home"), href: "/#main-content", key: "home" },
    { label: t("Horus"), href: "/#horus-intelligence", key: "horus" },
    { label: t("Pricing"), href: "/pricing", key: "pricing" },
    { label: t("About"), href: "/#about", key: "about" },
    { label: t("FAQ"), href: faqNavHref, key: "faq" },
  ]

  const productNavItems: NavLinkItem[] = [
    { label: t("Features"), href: "/#features", key: "features" },
    { label: t("How it works"), href: "/#how-it-works", key: "how" },
    { label: t("Evidence Vault"), href: "/#evidence-vault", key: "vault" },
    { label: t("Gap Analysis"), href: "/#gap-analysis", key: "analysis" },
    { label: t("Standards Hub"), href: "/#standards", key: "standards" },
    { label: t("Security"), href: "/#security", key: "security" },
  ]

  const productNavIcons: Record<string, typeof Layers> = {
    features: Layers,
    how: Workflow,
    vault: FileCheck,
    analysis: Microscope,
    standards: Scale,
    security: Shield,
  }

  const isNavItemActive = (key: string) => {
    if (key === "pricing") return pathname === "/pricing" || pathname.startsWith("/pricing/")
    if (key === "faq") return pathname === "/faq" || pathname.startsWith("/faq/") || (pathname === "/" && activeSection === "faq")
    if (pathname !== "/") return false
    return activeSection === key
  }

  const isProductGroupActive = productNavItems.some((item) => isNavItemActive(item.key))

  const productDropdownPanelClass = cn(
    "min-w-[11.5rem] rounded-2xl p-1.5 z-[60] !border shadow-none !backdrop-blur-2xl",
    isOverDark
      ? "!border-white/12 !bg-zinc-950/95 !text-white shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
      : "!border-black/[0.08] !bg-white/96 !text-foreground shadow-[0_16px_40px_rgba(0,0,0,0.14)]",
  )

  const productDropdownItemClass = (active: boolean) =>
    cn(
      "flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm font-medium transition-colors outline-none",
      isOverDark
        ? active
          ? "!bg-white/15 text-white"
          : "text-white/85 hover:!bg-white/10 hover:text-white focus:!bg-white/10 focus:text-white"
        : active
          ? "!bg-primary/10 text-primary"
          : "text-foreground/85 hover:!bg-black/5 focus:!bg-black/5",
    )

  const navLinkClass = (active: boolean) =>
    cn(
      "shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12px] md:text-[13px] font-medium transition-colors duration-300 xl:px-3",
      active
        ? isOverDark
          ? "bg-white/15 text-white shadow-sm ring-1 ring-white/10"
          : "bg-primary/10 text-primary ring-1 ring-primary/20"
        : isOverDark
          ? "text-white/75 hover:bg-white/10 hover:text-white"
          : "text-black/75 hover:bg-black/5 hover:text-black",
    )

  const rightSide = !user ? (
    <div className="flex items-center gap-1.5">
      <Link
        href="/login"
        className={cn(
          "px-3 py-1.5 text-sm font-medium transition-colors duration-200 rounded-full hover:bg-black/5 dark:hover:bg-white/10",
          isOverDark ? "text-white/70 hover:text-white" : "text-black/70 hover:text-black"
        )}
      >
        {t("Log in")}
      </Link>
      <button
        type="button"
        onClick={() => (onOpenDemo ? onOpenDemo("demo") : (window.location.href = "/"))}
        className={cn(demoBtnClass(isOverDark), "hidden md:inline-flex text-sm")}
      >
        {t("Book Demo")}
      </button>
    </div>
  ) : (
    <div className="flex items-center gap-1.5">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className={cn("h-9 px-2 sm:px-3 rounded-full gap-1.5 sm:gap-2 transition-colors duration-300 cursor-pointer", isOverDark ? "hover:bg-white/10" : "hover:bg-black/5")}>
            <span className={cn("h-6 w-6 rounded-full text-xs font-bold flex items-center justify-center transition-colors duration-300", isOverDark ? "bg-white/10 text-white" : "bg-primary/10 text-primary")}>
              {getInitials(user.name)}
            </span>
            <ChevronDown className={cn("h-4 w-4 transition-colors duration-300", isOverDark ? "text-white/60" : "text-black/50")} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52" sideOffset={10}>
          <DropdownMenuLabel className="font-normal">
            <p className="font-medium truncate">{user.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/platform/dashboard" className="flex items-center gap-2 cursor-pointer">
              <LayoutDashboard className="h-4 w-4" /> Go to Platform
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={handleLogout} className="cursor-pointer">
            <LogOut className="h-4 w-4" /> Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Link
        href="/platform/dashboard"
        className={cn(
          "hidden md:inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 hover:scale-[1.02]",
          isOverDark
            ? "bg-white text-black hover:bg-white/90 shadow-[0_0_20px_rgba(255,255,255,0.15)]"
            : "bg-[#0A0A0A] text-white hover:bg-black shadow-[0_4px_20px_rgba(0,0,0,0.1)]"
        )}
      >
        Dashboard
      </Link>
    </div>
  )

  const labels = {
    home: "Home",
    features: "Features",
    demo: "Book Demo",
    horus: "Horus AI",
    how: "How",
  }

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={footerInView ? { opacity: 0, y: -28, scale: 0.985 } : { opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-5 left-0 right-0 z-50 flex justify-center px-4 ${footerInView ? "pointer-events-none" : "pointer-events-none"}`}
      >
        <motion.div
          layout
          className={cn(
            "pointer-events-auto relative grid w-full items-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
            "grid-cols-[auto_minmax(0,1fr)_auto] gap-3 lg:gap-5",
            isCompact
              ? "max-w-[900px] p-1.5 pl-5 pr-1.5 rounded-full"
              : "max-w-5xl p-2 pl-6 pr-2 rounded-[2rem]",
            "before:pointer-events-none before:absolute before:inset-x-8 before:top-0 before:h-px before:rounded-full before:bg-gradient-to-r before:from-transparent before:via-white/90 before:to-transparent",
            isOverDark
              ? "border border-white/15 bg-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-1px_0_rgba(0,0,0,0.35),0_20px_48px_-20px_rgba(0,0,0,0.7)] backdrop-blur-2xl"
              : "border border-white/60 bg-white/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(15,23,42,0.06),0_20px_48px_-20px_rgba(15,23,42,0.35)] backdrop-blur-2xl"
          )}
        >
          {/* ── Logo (Left) ── */}
          <div className="flex shrink-0 min-w-[3.25rem]">
            <Link href="/" aria-label="Ayn home" className="group block py-0.5">
              <AynLogo size="nav" isArabic={isArabic} variant={isOverDark ? "on-dark" : "on-light"} />
            </Link>
          </div>

          {/* ── Desktop Nav Links ── */}
          <div className="hidden lg:flex min-w-0 justify-center px-1">
            <nav
              className={cn(
                "flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full px-1.5 py-1 transition-all duration-500 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                isOverDark
                  ? "bg-white/[0.07] border border-white/10"
                  : "bg-slate-900/[0.04] border border-white/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]"
              )}
            >
              {mainNavItems.slice(0, 2).map(({ label, href, key }) => {
                const active = isNavItemActive(key)
                const isHash = href.startsWith("/#")
                return (
                  <Link 
                    key={key} 
                    href={href} 
                    className={navLinkClass(active)}
                    onClick={(e) => {
                      if (isHash && pathname === "/") {
                        e.preventDefault()
                        scrollToSection(href.substring(2), key)
                      }
                    }}
                  >
                    {label}
                  </Link>
                )
              })}

              {/* Product dropdown — always on desktop to keep nav compact */}
              <DropdownMenu>
                <DropdownMenuTrigger
                  className={cn(
                    navLinkClass(isProductGroupActive),
                    "group inline-flex items-center gap-0.5 outline-none cursor-pointer data-[state=open]:bg-black/5 dark:data-[state=open]:bg-white/10",
                  )}
                >
                  {t("Product")}
                  <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-70 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="center"
                  sideOffset={12}
                  className={productDropdownPanelClass}
                >
                  <DropdownMenuLabel
                    className={cn(
                      "px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]",
                      isOverDark ? "text-white/40" : "text-muted-foreground",
                    )}
                  >
                    Explore
                  </DropdownMenuLabel>
                  {productNavItems.map(({ label, href, key }) => {
                    const Icon = productNavIcons[key]
                    const active = isNavItemActive(key)
                    return (
                      <DropdownMenuItem key={key} asChild className="p-0 focus:bg-transparent">
                        <Link href={href} className={productDropdownItemClass(active)}>
                          <Icon
                            className={cn(
                              "h-4 w-4 shrink-0",
                              active
                                ? isOverDark
                                  ? "text-white"
                                  : "text-primary"
                                : isOverDark
                                  ? "text-white/55"
                                  : "text-muted-foreground",
                            )}
                          />
                          {label}
                        </Link>
                      </DropdownMenuItem>
                    )
                  })}
                </DropdownMenuContent>
              </DropdownMenu>

              {mainNavItems.slice(2).map(({ label, href, key }) => {
                const active = isNavItemActive(key)
                const isHash = href.startsWith("/#")
                return (
                  <Link 
                    key={key} 
                    href={href} 
                    className={navLinkClass(active)}
                    onClick={(e) => {
                      if (isHash && pathname === "/") {
                        e.preventDefault()
                        scrollToSection(href.substring(2), key)
                      }
                    }}
                  >
                    {label}
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* ── Right Side (Buttons) ── */}
          <div className="flex shrink-0 justify-end">
            {rightSide}
          </div>
        </motion.div>
      </motion.header>

      {/* Floating bottom navigation dock for mobile */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] md:hidden flex items-center pointer-events-auto select-none">
        <div className="relative flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-3 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(15,23,42,0.06),0_18px_44px_-18px_rgba(15,23,42,0.35)] backdrop-blur-2xl">
          <div className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" aria-hidden />
          <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/60 to-white/0" aria-hidden />
          <BottomTab
            icon={Home}
            label={labels.home}
            active={activeSection === "home"}
            onClick={() => scrollToSection("main-content", "home")}
          />
          <BottomTab
            icon={Brain}
            label={labels.horus}
            active={activeSection === "horus"}
            onClick={() => scrollToSection("horus-intelligence", "horus")}
          />
          <BottomTab
            icon={Layers}
            label={labels.features}
            active={activeSection === "features"}
            onClick={() => scrollToSection("features", "features")}
          />
          <BottomTab
            icon={Workflow}
            label={labels.how || "How"}
            active={activeSection === "how"}
            onClick={() => scrollToSection("how-it-works", "how")}
          />
          <div className="z-10 mx-1 h-8 w-px bg-slate-900/10" aria-hidden />
          <DemoButton
            label={labels.demo}
            onClick={() => openDemo()}
          />
        </div>
      </div>
    </>
  )
}

const BottomTab = ({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: any
  label: string
  active: boolean
  onClick: () => void
}) => {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="relative flex flex-col items-center justify-center shrink-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={() => setHovered(true)}
      onTouchEnd={() => setTimeout(() => setHovered(false), 800)}
    >
      <button
        onClick={onClick}
        type="button"
        className={cn(
          "transition-all duration-300 flex items-center justify-center relative cursor-pointer outline-none select-none shrink-0 z-10 rounded-full",
          active
            ? "w-10 h-10 scale-110 bg-primary/12 text-primary ring-1 ring-primary/20 shadow-[0_2px_10px_-4px_rgba(0,122,255,0.55)]"
            : "w-10 h-10 text-slate-500 hover:bg-slate-900/5 hover:text-slate-900 active:scale-90"
        )}
        style={{ WebkitTapHighlightColor: "transparent", borderRadius: "9999px" }}
      >
        <Icon className="w-5 h-5" />
        {active && (
          <motion.span
            layoutId="activeDot"
            className="absolute bottom-1 w-1 h-1 rounded-full bg-primary"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
      </button>
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: -45, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.12 }}
            className="absolute z-[110] px-2.5 py-1.5 text-[11px] font-semibold text-white bg-zinc-900 dark:bg-zinc-800 rounded-lg shadow-lg whitespace-nowrap pointer-events-none border border-white/10"
          >
            {label}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const DemoButton = ({ label, onClick }: { label: string; onClick: () => void }) => {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="relative flex flex-col items-center justify-center shrink-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={() => setHovered(true)}
      onTouchEnd={() => setTimeout(() => setHovered(false), 800)}
    >
      <button
        onClick={onClick}
        type="button"
        className="w-10 h-10 flex items-center justify-center bg-primary/10 text-primary shadow-[inset_0_1px_4px_rgba(255,255,255,0.05)] border border-primary/20 active:scale-95 hover:bg-primary/20 transition-all duration-300 cursor-pointer outline-none select-none shrink-0"
        style={{ WebkitTapHighlightColor: "transparent", borderRadius: "9999px" }}
      >
        <CalendarDays className="w-5 h-5 drop-shadow-[0_0_8px_rgba(0,122,255,0.4)]" />
      </button>
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: -45, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.12 }}
            className="absolute z-[110] px-2.5 py-1.5 text-[11px] font-semibold text-white bg-zinc-900 dark:bg-zinc-800 rounded-lg shadow-lg whitespace-nowrap pointer-events-none border border-white/10"
          >
            {label}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

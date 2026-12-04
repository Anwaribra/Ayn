"use client"

import { cn } from "@/lib/utils"

/** Background the logo sits on: drives light vs dark wordmark treatment. */
export type AynLogoVariant = "on-light" | "on-dark" | "auto"

interface AynLogoProps {
  className?: string
  size?: "xs" | "sm" | "nav" | "md" | "lg" | "xl"
  /** Kept for older call sites. The mark has no glow. */
  withGlow?: boolean
  animated?: boolean
  heroStyle?: boolean
  /** Eye mark only, for the collapsed sidebar */
  markOnly?: boolean
  isArabic?: boolean
  variant?: AynLogoVariant
}

const sizeClasses = {
  xs: "text-lg",
  sm: "text-xl",
  nav: "text-[1.35rem]",
  md: "text-4xl",
  lg: "text-6xl",
  xl: "text-8xl",
} as const

/**
 * The Ayn eye. "Ayn" means eye in Arabic: an almond lid, an iris ring and a
 * solid pupil with one highlight. Strokes follow the text color, the pupil
 * takes the brand blue.
 */
export function AynMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("h-[1em] w-[1em] shrink-0", className)}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.5 16C6 9.8 10.6 7 16 7s10 2.8 13.5 9C26 22.2 21.4 25 16 25S6 22.2 2.5 16Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="5.6" className="fill-primary" />
      <circle cx="17.9" cy="14.1" r="1.45" fill="#fff" />
    </svg>
  )
}

export function AynLogo({
  className,
  size = "md",
  animated = false,
  markOnly = false,
  isArabic = false,
  variant = "auto",
}: AynLogoProps) {
  const colorClass =
    variant === "on-dark" ? "text-white" : variant === "on-light" ? "text-black" : "text-foreground"

  return (
    <div
      className={cn("relative inline-flex items-center justify-center select-none", className)}
      aria-label={markOnly ? "Ayn" : undefined}
      role={markOnly ? "img" : undefined}
    >
      <span
        className={cn(
          "relative z-10 inline-flex items-center gap-[0.32em] font-semibold leading-none tracking-[-0.045em]",
          sizeClasses[size],
          colorClass,
          animated && "animate-float",
        )}
        style={{ fontFamily: "var(--font-display)" }}
      >
        <AynMark />
        {!markOnly && <span>{isArabic ? "عين" : "Ayn"}</span>}
      </span>
    </div>
  )
}

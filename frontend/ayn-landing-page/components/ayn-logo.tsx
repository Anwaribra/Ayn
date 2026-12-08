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
          "relative z-10 inline-flex items-center font-semibold leading-none tracking-[-0.045em]",
          sizeClasses[size],
          colorClass,
          isArabic && "font-arabic",
          animated && "animate-float",
        )}
        style={{ fontFamily: isArabic ? undefined : "var(--font-display)" }}
      >
        <span className={isArabic ? "ar-wordmark" : undefined}>{isArabic ? "عين" : markOnly ? "A" : "Ayn"}</span>
      </span>
    </div>
  )
}

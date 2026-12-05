"use client"

import { useUiLanguage } from "@/lib/ui-language-context"

export function SkipLink() {
  const { isArabic } = useUiLanguage()
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-background focus:text-foreground"
    >
      {isArabic ? "تجاوز إلى المحتوى" : "Skip to Content"}
    </a>
  )
}

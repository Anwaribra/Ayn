"use client"

import { cn } from "@/lib/utils"
import { useUiLanguage } from "@/lib/ui-language-context"

/** Small flat pill that flips the UI language. Light surfaces only. */
export function LanguagePill({ className }: { className?: string }) {
  const { isArabic, toggleLanguage } = useUiLanguage()

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
      title={isArabic ? "English" : "العربية"}
      className={cn(
        "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-slate-900/10 bg-white/70 px-2.5 text-[11px] font-semibold tracking-[0.08em] text-slate-700 backdrop-blur transition-colors hover:bg-white hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
        isArabic && "font-arabic tracking-normal",
        className,
      )}
    >
      {isArabic ? "EN" : "AR"}
    </button>
  )
}

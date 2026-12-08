"use client"

import { cn } from "@/lib/utils"
import { useT } from "@/lib/landing-i18n"

/** "Built by Thinker" credit. Uses the Thinker two-part mark, tinted with the surrounding text color. */
export function BuiltByThinker({ className }: { className?: string }) {
  const t = useT()
  return (
    <a
      href="https://www.thinkerlab.tech"
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-current/15 px-3 py-1.5 text-[13px] opacity-80 transition-opacity hover:opacity-100",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="inline-block h-[0.92em] w-[1.13em] bg-current"
        style={{ mask: "url(/thinker/mark.png) center/contain no-repeat", WebkitMask: "url(/thinker/mark.png) center/contain no-repeat" }}
      />
      {t("Built by Thinker")}
    </a>
  )
}

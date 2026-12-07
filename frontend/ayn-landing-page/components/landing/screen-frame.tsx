"use client"

import { cn } from "@/lib/utils"

/**
 * The shared product frame: browser chrome plus a white screen.
 * Both the hero preview and the showcase render inside this so the two
 * read as the same product rather than two different mocks.
 */
export function ScreenFrame({
  title,
  url,
  children,
  className,
}: {
  title?: string
  url?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      dir="ltr"
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-white shadow-[0_34px_90px_-38px_rgba(15,23,42,0.45)]",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-border/60 bg-slate-50/80 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        {url ? (
          <span className="ml-2 min-w-0 flex-1 truncate rounded-md border border-border/60 bg-white px-2 py-0.5 text-[10px] font-medium text-slate-400">
            {url}
          </span>
        ) : (
          <span className="ml-2 truncate text-[11px] font-medium text-slate-500">{title}</span>
        )}
      </div>
      <div className="flex-1">{children}</div>
    </div>
  )
}

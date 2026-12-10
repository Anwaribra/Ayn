"use client"

import { createPortal } from "react-dom"
import { useUiLanguage } from "@/lib/ui-language-context"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"
import type { WorkflowRunItem } from "./types"
import { formatDuration, formatTime } from "./formatters"
import { runStatusClass } from "./status-styles"

export function WorkflowRunDetailsModal({
  run,
  onClose,
}: {
  run: WorkflowRunItem
  onClose: () => void
}) {
  const { isArabic } = useUiLanguage()
  return createPortal(
    <div className="fixed inset-0 z-[120] flex items-start justify-center overflow-y-auto p-4 sm:items-center sm:p-6">
      <button type="button" className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} aria-label={isArabic ? "إغلاق تفاصيل التشغيل" : "Close run details"} />
      <div className="relative w-full max-w-lg border border-border bg-card rounded-[28px] p-6 overflow-hidden max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h3 className="text-lg font-bold text-foreground">{run.workflowName}</h3>
            <p className="text-sm text-muted-foreground mt-0.5">{isArabic ? "تفاصيل التشغيل" : "Run details"}</p>
          </div>
          <button type="button" className="p-2 rounded-lg border border-border bg-card shrink-0" onClick={onClose}>
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="border border-border bg-card rounded-xl p-3">
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-1">{isArabic ? "الحالة" : "Status"}</div>
            <span className={cn("inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.14em]", runStatusClass(run.status))}>
              {run.status}
            </span>
          </div>
          <div className="border border-border bg-card rounded-xl p-3">
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-1">{isArabic ? "المُشغِّل" : "Trigger"}</div>
            <div className="text-sm font-semibold text-foreground">{run.trigger}</div>
          </div>
          <div className="border border-border bg-card rounded-xl p-3">
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-1">{isArabic ? "بدأ" : "Started"}</div>
            <div className="text-sm font-semibold text-foreground">{formatTime(run.startedAt)}</div>
          </div>
          <div className="border border-border bg-card rounded-xl p-3">
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-1">{isArabic ? "المدة" : "Duration"}</div>
            <div className="text-sm font-semibold text-foreground">{formatDuration(run)}</div>
          </div>
          {run.startedBy ? (
            <div className="border border-border bg-card rounded-xl p-3 sm:col-span-2">
              <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-1">{isArabic ? "بدأ بواسطة" : "Started By"}</div>
              <div className="text-sm font-semibold text-foreground">{run.startedBy}</div>
            </div>
          ) : null}
        </div>

        {run.message ? (
          <div className="border border-border bg-card rounded-xl p-4 mt-3">
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-1">{isArabic ? "الرسالة" : "Message"}</div>
            <p className="text-sm text-foreground leading-relaxed">{run.message}</p>
          </div>
        ) : null}
      </div>
    </div>
  ,
    document.body,
  )
}

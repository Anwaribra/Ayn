"use client"

import { createPortal } from "react-dom"
import { useUiLanguage } from "@/lib/ui-language-context"
import { arTemplate, arCategory } from "./ar-steps"
import { X, ArrowRight, CheckCircle2 } from "lucide-react"
import type { WorkflowTemplate } from "./types"

export function WorkflowTemplatePreviewModal({
  template,
  onClose,
  onUseTemplate,
}: {
  template: WorkflowTemplate
  onClose: () => void
  onUseTemplate: (t: WorkflowTemplate) => void
}) {
  const { isArabic } = useUiLanguage()
  const localized = arTemplate(template, isArabic)
  return createPortal(
    <div className="fixed inset-0 z-[120] flex items-start justify-center overflow-y-auto p-4 sm:items-center sm:p-6">
      <button type="button" className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} aria-label={isArabic ? "إغلاق معاينة القالب" : "Close template preview"} />
      <div className="relative w-full max-w-lg border border-border bg-card rounded-[28px] p-6 overflow-hidden max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <div className={`absolute inset-0 bg-gradient-to-br ${template.glow} opacity-40 pointer-events-none`} />
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-1">{arCategory(template.category, isArabic)}</div>
              <h3 className="text-xl font-bold text-foreground">{localized.title}</h3>
              <p dir="auto" className="text-sm text-muted-foreground mt-1">{localized.description}</p>
            </div>
            <button type="button" className="p-2 rounded-lg border border-border bg-card shrink-0" onClick={onClose}>
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>

          <div className="space-y-2 mb-6">
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-2">{isArabic ? "خطوات المسار" : "Pipeline Steps"}</div>
            {localized.steps.map((step, i) => (
              <div key={step.label} className="flex items-center gap-3 border border-border bg-card rounded-xl p-3">
                <div className="w-7 h-7 rounded-full border border-[var(--border-border)] bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary shrink-0">
                  {i + 1}
                </div>
                <div>
                  <div className="text-xs font-bold text-foreground">{step.label}</div>
                  <div className="text-[10px] text-muted-foreground">{step.detail}</div>
                </div>
                {i < template.steps.length - 1 ? (
                  <ArrowRight className="w-3 h-3 text-muted-foreground ml-auto shrink-0" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--status-success)] ml-auto shrink-0" />
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-[10px] font-semibold uppercase tracking-[0.14em] hover:bg-primary/90 transition-colors"
              onClick={() => onUseTemplate(template)}
            >
              {isArabic ? "استخدم القالب" : "Use Template"}
            </button>
            <button type="button" className="px-4 py-2 rounded-xl border border-border bg-card text-muted-foreground text-[10px] font-semibold uppercase tracking-[0.14em]" onClick={onClose}>
              {isArabic ? "إغلاق" : "Close"}
            </button>
          </div>
        </div>
      </div>
    </div>
  ,
    document.body,
  )
}

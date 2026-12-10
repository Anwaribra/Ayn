"use client"

import { createPortal } from "react-dom"
import { useUiLanguage } from "@/lib/ui-language-context"
import { arStep, arTrigger } from "./ar-steps"
import { X } from "lucide-react"
import { TRIGGER_STEPS, DEFAULT_STEPS } from "./constants"

export function WorkflowBuilderDialog({
  open,
  builderWorkflowId,
  builderTemplate,
  builderName,
  builderDescription,
  builderTrigger,
  onBuilderNameChange,
  onBuilderDescriptionChange,
  onBuilderTriggerChange,
  onClose,
  onSave,
}: {
  open: boolean
  builderWorkflowId: string | null
  builderTemplate: string | null
  builderName: string
  builderDescription: string
  builderTrigger: string
  onBuilderNameChange: (v: string) => void
  onBuilderDescriptionChange: (v: string) => void
  onBuilderTriggerChange: (v: string) => void
  onClose: () => void
  onSave: () => void
}) {
  const { isArabic } = useUiLanguage()
  if (!open) return null

  const builderSteps = TRIGGER_STEPS[builderTrigger] ?? DEFAULT_STEPS

  return createPortal(
    <div className="fixed inset-0 z-[120] flex items-start justify-center overflow-y-auto p-4 sm:items-center sm:p-6">
      <button type="button" className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} aria-label={isArabic ? "إغلاق منشئ الأتمتة" : "Close workflow builder"} />
      <div className="relative border border-border bg-card w-full max-w-2xl rounded-[28px] overflow-hidden max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <div className="flex items-center justify-between gap-4 p-6 border-b border-[var(--border-subtle)]">
          <div>
            <h3 className="text-lg font-bold text-foreground">
              {isArabic ? (builderWorkflowId ? "تعديل الأتمتة" : builderTemplate ? `جديدة من "${builderTemplate}"` : "أتمتة جديدة") : builderWorkflowId ? "Edit automation" : builderTemplate ? `New from "${builderTemplate}"` : "New automation"}
            </h3>
            <p className="text-sm text-muted-foreground mt-0.5">{isArabic ? "حدّد ما يعمل ومتى يبدأ." : "Define what runs and when it triggers."}</p>
          </div>
          <button type="button" className="p-2 rounded-lg border border-border bg-card shrink-0" onClick={onClose}>
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)]">
          <div className="p-6 space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{isArabic ? "الاسم" : "Name"}</label>
              <input
                value={builderName}
                onChange={(e) => onBuilderNameChange(e.target.value)}
                placeholder={isArabic ? "مثال: مسار استقبال الأدلة" : "e.g. Evidence intake pipeline"}
                className="w-full h-10 border border-border bg-card rounded-xl px-3 text-sm text-foreground"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{isArabic ? "الوصف" : "Description"}</label>
              <textarea
                value={builderDescription}
                onChange={(e) => onBuilderDescriptionChange(e.target.value)}
                placeholder={isArabic ? "ماذا تفعل هذه الأتمتة؟" : "What does this automation do?"}
                rows={3}
                className="w-full border border-border bg-card rounded-xl px-3 py-2 text-sm text-foreground resize-none"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{isArabic ? "المُشغِّل" : "Trigger"}</label>
              <select
                value={builderTrigger}
                onChange={(e) => onBuilderTriggerChange(e.target.value)}
                className="w-full h-10 border border-border bg-card rounded-xl px-3 text-sm text-foreground"
              >
                {["On Upload", "On Evidence Update", "On Analysis Request"].map((t) => (
                  <option key={t} value={t}>
                    {arTrigger(t, isArabic)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="p-6">
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-3">{isArabic ? "خطوات المسار الافتراضية" : "Default Pipeline Steps"}</div>
            <div className="space-y-2">
              {builderSteps.map((rawStep, i) => {
                const step = arStep(rawStep, isArabic)
                return (
                <div key={step.label} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full border border-[var(--border-border)] bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-foreground">{step.label}</div>
                    <div className="text-[10px] text-muted-foreground">{step.detail}</div>
                  </div>
                </div>
                )
              })}
            </div>
            <p className="text-[10px] text-muted-foreground mt-4 leading-relaxed">
              {isArabic ? "الخطوات مهيأة مسبقاً لهذا المُشغِّل. التخصيص الكامل للخطوات في إصدار قادم." : "Steps are preconfigured for this trigger type. Full step customization is coming in a future release."}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 p-5 border-t border-[var(--border-subtle)]">
          <button
            type="button"
            className="px-4 py-2 rounded-xl border border-border bg-card text-muted-foreground text-[10px] font-semibold uppercase tracking-[0.14em] hover:text-foreground"
            onClick={onClose}
          >
            {isArabic ? "إلغاء" : "Cancel"}
          </button>
          <button
            type="button"
            className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-[10px] font-semibold uppercase tracking-[0.14em] hover:bg-primary/90 transition-colors"
            onClick={onSave}
          >
            {isArabic ? (builderWorkflowId ? "حفظ التغييرات" : "حفظ الأتمتة") : builderWorkflowId ? "Save Changes" : "Save automation"}
          </button>
        </div>
      </div>
    </div>
  ,
    document.body,
  )
}

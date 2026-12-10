import { Play, Pause, Workflow } from "lucide-react"
import { useUiLanguage } from "@/lib/ui-language-context"

export function WorkflowStatsRow({
  activeCount,
  pausedCount,
  totalCount,
  isLoading,
}: {
  activeCount: number
  pausedCount: number
  totalCount: number
  isLoading: boolean
}) {
  const { isArabic } = useUiLanguage()
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {[
        { label: isArabic ? "نشطة" : "Active", value: isLoading ? "…" : String(activeCount), icon: Play, color: "text-[var(--status-success)]", note: isArabic ? "تعمل الآن" : "running now" },
        { label: isArabic ? "متوقفة" : "Paused", value: isLoading ? "…" : String(pausedCount), icon: Pause, color: "text-[var(--status-warning)]", note: isArabic ? "موقوفة مؤقتاً" : "temporarily stopped" },
        { label: isArabic ? "الإجمالي" : "Total", value: isLoading ? "…" : String(totalCount), icon: Workflow, color: "text-primary", note: isArabic ? "أتمتة معرّفة" : "automations defined" },
      ].map((stat) => (
        <div key={stat.label} className="border border-border bg-card p-5 rounded-xl flex items-center gap-4 border-border">
          <div className="w-10 h-10 rounded-xl border border-border bg-card flex items-center justify-center shrink-0">
            <stat.icon className={`w-5 h-5 ${stat.color}`} />
          </div>
          <div>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.14em]">{stat.label}</div>
            <div className="text-[10px] text-muted-foreground">{stat.note}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

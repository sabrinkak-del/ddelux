import { Badge } from "@/components/ui/badge"

const pipelineItems = [
  { amount: "₪162M", stage: "איתור נכס", property: "פנטהאוז רוטשילד" },
  { amount: "₪214M", stage: "סיור מתקדם", property: "דופלקס נווה צדק" },
  { amount: "₪318M", stage: "משא ומתן", property: "אחוזת דניה" },
  { amount: "₪198M", stage: "סגירה", property: "פנטהאוז שרונה" },
]

export function PipelineCard() {
  return (
    <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-3xl p-6">
      <h2 className="text-[22px] font-serif font-semibold">פייפליין עסקאות</h2>
      <p className="text-[var(--muted-foreground)] text-sm">ערך כולל ₪892M</p>
      <ul className="mt-4 space-y-3">
        {pipelineItems.map((item, index) => (
          <li key={index} className="flex items-center gap-3">
            <Badge variant="outline" className="border-[var(--gold-border)] rounded-full px-2.5 py-1 text-xs">
              {item.amount}
            </Badge>
            <span>{item.stage} — {item.property}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

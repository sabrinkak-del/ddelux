const activityItems = [
  { title: "פגישת אסטרטגיה עם משפחת ברק", time: "היום · 10:30" },
  { title: "חתימת LOI — פנטהאוז שרונה", time: "אתמול · 17:10" },
  { title: "סיור פרטי — וילה קיסריה", time: "אתמול · 12:00" },
]

export function ActivityCard() {
  return (
    <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-3xl p-6">
      <h2 className="text-[22px] font-serif font-semibold">פעילות אחרונה</h2>
      <ul className="mt-4 space-y-3">
        {activityItems.map((item, index) => (
          <li key={index} className="text-[var(--muted-foreground)]">
            <span className="text-[var(--sand-50)]">{item.title}</span>
            <span className="text-sm"> — {item.time}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

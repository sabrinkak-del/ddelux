interface KpiCardProps {
  label: string
  value: string
  change: string
}

export function KpiCard({ label, value, change }: KpiCardProps) {
  return (
    <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-[20px] p-4">
      <div className="uppercase tracking-[0.3em] text-xs text-[var(--muted)]">
        {label}
      </div>
      <div className="text-2xl font-bold mt-2.5">{value}</div>
      <div className="text-[var(--emerald-600)] text-xs">{change}</div>
    </div>
  )
}

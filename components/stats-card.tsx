interface StatsCardProps {
  label: string
  value: string
  subtitle: string
}

export function StatsCard({ label, value, subtitle }: StatsCardProps) {
  return (
    <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-3xl p-6">
      <div className="uppercase tracking-[0.3em] text-xs text-[var(--muted)]">
        {label}
      </div>
      <div className="text-4xl font-bold mt-3">{value}</div>
      <div className="text-[var(--muted-foreground)] text-sm">{subtitle}</div>
    </div>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { StatsCard } from "@/components/stats-card"
import { KpiCard } from "@/components/kpi-card"

export function HeroSection() {
  return (
    <section className="mt-8 bg-gradient-to-br from-[rgba(16,18,22,0.9)] to-[rgba(22,26,33,0.6)] border border-[rgba(214,182,118,0.2)] shadow-[0_20px_60px_rgba(0,0,0,0.4)] rounded-[32px] p-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div>
        <div className="uppercase tracking-[0.35em] text-xs text-[var(--muted)]">
          Ddelux Prime Real Estate
        </div>
        <h1 className="mt-4 text-4xl lg:text-5xl font-serif font-bold leading-tight">
          שליטה מלאה בעולם הנדל״ן היוקרתי
        </h1>
        <p className="text-[var(--muted-foreground)] text-base max-w-[520px] mt-4">
          מרכז שליטה שמחבר עסקאות, נכסים ולקוחות VIP עם חוויית שירות פרטית.
          כל צוות Ddelux מסונכרן בזמן אמת — מהליד הראשון ועד חתימה.
        </p>
        <div className="mt-5 flex gap-3 flex-wrap">
          <Button className="rounded-full bg-[rgba(214,182,118,0.9)] text-[#0b0c10] px-5 py-2.5 font-semibold hover:bg-[var(--gold-400)]">
            ניתוח ביצועים
          </Button>
          <Button variant="outline" className="rounded-full border-white/20 bg-transparent text-[var(--sand-50)] px-5 py-2.5 hover:bg-white/10">
            צפייה בתיקי לקוחות
          </Button>
        </div>
      </div>

      <div>
        <StatsCard 
          label="קצב סגירה חודשי" 
          value="92%" 
          subtitle="עלייה של 14% מול חודש קודם" 
        />
        <div className="grid grid-cols-2 gap-4 mt-4">
          <KpiCard label="עסקאות פתוחות" value="48" change="+12%" />
          <KpiCard label="נכסים בלעדיים" value="126" change="+8%" />
        </div>
      </div>
    </section>
  )
}

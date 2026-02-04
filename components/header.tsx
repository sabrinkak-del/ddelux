"use client"

import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="flex items-center justify-between gap-4 border border-white/10 bg-white/5 rounded-full px-6 py-3 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full border border-[var(--gold-border)] bg-[var(--gold-bg)] grid place-items-center font-bold">
          D
        </div>
        <div>
          <div className="font-bold">Ddelux</div>
          <div className="text-xs text-[var(--muted-foreground)]">CRM נדל״ן יוקרתי</div>
        </div>
      </div>
      
      <nav className="hidden lg:flex gap-6 text-sm text-[var(--muted-foreground)]">
        <span className="cursor-pointer hover:text-[var(--sand-50)] transition-colors">לוח בקרה</span>
        <span className="cursor-pointer hover:text-[var(--sand-50)] transition-colors">נכסים</span>
        <span className="cursor-pointer hover:text-[var(--sand-50)] transition-colors">לקוחות</span>
        <span className="cursor-pointer hover:text-[var(--sand-50)] transition-colors">פיננסים</span>
        <span className="cursor-pointer hover:text-[var(--sand-50)] transition-colors">משימות</span>
      </nav>
      
      <Button className="rounded-full border border-[var(--gold-border)] bg-[var(--gold-bg)] text-[var(--sand-50)] px-5 py-2.5 font-semibold hover:bg-[rgba(214,182,118,0.3)]">
        צור נכס חדש
      </Button>
    </header>
  )
}

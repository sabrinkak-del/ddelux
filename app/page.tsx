import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { DashboardGrid } from "@/components/dashboard-grid"

export default function Home() {
  return (
    <div className="px-6 py-10 pb-20">
      <div className="max-w-[1100px] mx-auto">
        <Header />
        <HeroSection />
        <DashboardGrid />
      </div>
    </div>
  )
}

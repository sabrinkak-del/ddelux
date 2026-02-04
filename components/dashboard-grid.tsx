import { PipelineCard } from "@/components/pipeline-card"
import { ActivityCard } from "@/components/activity-card"

export function DashboardGrid() {
  return (
    <section className="grid gap-6 mt-6 lg:grid-cols-2">
      <PipelineCard />
      <ActivityCard />
    </section>
  )
}

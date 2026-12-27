import {
  CheckCircle2,
  Zap,
  Flag,
  Target,
} from 'lucide-react'

import type { DashboardSummary } from '../types/dashboard'

interface SummaryCardsProps {
  summary: DashboardSummary
}

function SummaryCards({ summary }: SummaryCardsProps) {
  const cards = [
    {
      label: 'Quests Completed',
      value: `${summary.completedQuestsToday}/${summary.totalQuestsToday}`,
      description: 'Today',
      icon: CheckCircle2,
      color: 'text-success',
      background: 'bg-success/10',
    },
    {
      label: 'Total Player XP',
      value: summary.totalPlayerXp.toLocaleString(),
      description: 'Lifetime earned',
      icon: Zap,
      color: 'text-primary',
      background: 'bg-primary/10',
    },
    {
      label: 'Upcoming Milestones',
      value: summary.upcomingMilestones.toString(),
      description: 'In progress',
      icon: Flag,
      color: 'text-secondary',
      background: 'bg-secondary/10',
    },
    {
      label: 'Daily Progress',
      value:
        summary.totalQuestsToday > 0
          ? `${Math.round(
              (summary.completedQuestsToday /
                summary.totalQuestsToday) *
                100,
            )}%`
          : '—',
      description: 'Completion rate',
      icon: Target,
      color: 'text-warning',
      background: 'bg-warning/10',
    },
  ]

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon

        return (
          <div
            key={card.label}
            className="rounded-xl border border-white/10 bg-surface p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted">
                {card.label}
              </p>

              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.background} ${card.color}`}
              >
                <Icon size={20} />
              </div>
            </div>

            <p className="mt-4 text-2xl font-bold text-text">
              {card.value}
            </p>

            <p className="mt-1 text-xs text-muted">
              {card.description}
            </p>
          </div>
        )
      })}
    </section>
  )
}

export default SummaryCards
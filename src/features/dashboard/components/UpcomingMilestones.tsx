import { Flag, ArrowUpRight, CircleDot } from 'lucide-react'

export interface Milestone {
  id: string
  title: string
  description: string
  domain: string
  progress: number
  target: number
  rewardXp: number
}

interface UpcomingMilestonesProps {
  milestones: Milestone[]
}

function UpcomingMilestones({ milestones }: UpcomingMilestonesProps) {
  return (
    <section>
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Long-Term Progress
        </p>

        <h2 className="mt-2 text-xl font-bold text-text">
          Upcoming Milestones
        </h2>

        <p className="mt-1 text-sm text-muted">
          Track the larger achievements you're working towards.
        </p>
      </div>

      {milestones.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/15 bg-surface p-8 text-center">
          <Flag size={26} className="mx-auto text-muted" />

          <p className="mt-3 font-medium text-text">
            No active milestones
          </p>

          <p className="mt-1 text-sm text-muted">
            Your long-term achievements will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {milestones.map((milestone) => {
            const percentage = Math.min(
              (milestone.progress / milestone.target) * 100,
              100,
            )

            return (
              <div
                key={milestone.id}
                className="rounded-xl border border-white/10 bg-surface p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Flag size={20} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-text">
                        {milestone.title}
                      </h3>

                      <p className="mt-1 text-sm text-muted">
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight size={18} className="shrink-0 text-muted" />
                </div>

                <div className="mt-5 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 capitalize text-muted">
                    <CircleDot size={13} />
                    {milestone.domain}
                  </span>

                  <span className="font-medium text-primary">
                    +{milestone.rewardXp} XP
                  </span>
                </div>

                <div className="mt-3 h-2 overflow-hidden rounded-full bg-background">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                <p className="mt-2 text-right text-xs text-muted">
                  {milestone.progress} / {milestone.target} completed
                </p>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default UpcomingMilestones
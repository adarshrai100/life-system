import {
  CheckCircle2,
  Flag,
  TrendingUp,
  Trophy,
  Zap,
  Clock,
} from 'lucide-react'

import type {
  ActivityRecord,
  ActivityType,
} from '../types/activity'

interface RecentActivityProps {
  activities: ActivityRecord[]
}

const activityIcons: Record<ActivityType, typeof Zap> = {
  'quest-completed': CheckCircle2,
  'milestone-completed': Flag,
  'level-up': Trophy,
  'attribute-progress': TrendingUp,
  'xp-adjustment': Zap,
}

const activityColors: Record<ActivityType, string> = {
  'quest-completed': 'text-success bg-success/10',
  'milestone-completed': 'text-warning bg-warning/10',
  'level-up': 'text-primary bg-primary/10',
  'attribute-progress': 'text-secondary bg-secondary/10',
  'xp-adjustment': 'text-muted bg-panel',
}

function RecentActivity({ activities }: RecentActivityProps) {
  const sortedActivities = [...activities]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime(),
    )
    .slice(0, 5)

  return (
    <section>
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Progress History
        </p>

        <h2 className="mt-2 text-xl font-bold text-text">
          Recent Activity
        </h2>

        <p className="mt-1 text-sm text-muted">
          A record of your recent achievements and progression.
        </p>
      </div>

      <div className="rounded-xl border border-white/10 bg-surface p-5">
        {sortedActivities.length === 0 ? (
          <div className="py-8 text-center">
            <Clock size={25} className="mx-auto text-muted" />

            <p className="mt-3 font-medium text-text">
              No activity recorded yet
            </p>

            <p className="mt-1 text-sm text-muted">
              Your completed activities will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {sortedActivities.map((activity, index) => {
              const Icon = activityIcons[activity.type]
              const color = activityColors[activity.type]

              return (
                <div
                  key={activity.id}
                  className="flex items-start gap-3"
                >
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${color}`}>
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-text">
                        {activity.title}
                      </h3>

                      {activity.xpEarned !== undefined && (
                        <span className="text-xs font-semibold text-primary">
                          +{activity.xpEarned} XP
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-sm leading-5 text-muted">
                      {activity.description}
                    </p>

                    <p className="mt-2 text-xs text-muted">
                      {new Date(activity.createdAt).toLocaleString(
                        undefined,
                        {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        },
                      )}
                    </p>
                  </div>

                  {index !== sortedActivities.length - 1 && (
                    <div className="hidden" />
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

export default RecentActivity
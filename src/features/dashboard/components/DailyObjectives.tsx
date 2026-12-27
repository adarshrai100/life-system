import { Check, Clock3, Plus, Target } from 'lucide-react'

import type {
  Quest,
  QuestDifficulty,
} from '../../quests/types/quest'

interface DailyObjectivesProps {
  quests: Quest[]
}

const difficultyColors: Record<QuestDifficulty, string> = {
  trivial: 'text-muted',
  easy: 'text-success',
  normal: 'text-primary',
  challenging: 'text-secondary',
  hard: 'text-warning',
  exceptional: 'text-purple-400',
}

function DailyObjectives({ quests }: DailyObjectivesProps) {
  const dailyQuests = quests.filter(
    (quest) => quest.type === 'daily' && quest.status !== 'archived',
  )

  const completedCount = dailyQuests.filter(
    (quest) => quest.status === 'completed',
  ).length

  return (
    <section>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Today's Mission
          </p>

          <h2 className="mt-2 text-xl font-bold text-text">
            Daily Objectives
          </h2>

          <p className="mt-1 text-sm text-muted">
            Choose your objectives and make progress at your own pace.
          </p>
        </div>

        <button
          type="button"
          disabled
          className="flex cursor-not-allowed items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-4 py-2.5 text-sm font-medium text-primary opacity-70"
          title="Quest creation will be implemented in a later step"
        >
          <Plus size={17} />
          Build Today's Plan
        </button>
      </div>

      <div className="mb-4 flex items-center justify-between rounded-xl border border-white/10 bg-surface px-5 py-4">
        <div className="flex items-center gap-3">
          <Target size={20} className="text-primary" />

          <span className="text-sm font-medium text-text">
            Today's Progress
          </span>
        </div>

        <span className="text-sm font-semibold text-primary">
          {completedCount} / {dailyQuests.length} Completed
        </span>
      </div>

      <div className="space-y-3">
        {dailyQuests.map((quest) => {
          const isCompleted = quest.status === 'completed'

          return (
            <div
              key={quest.id}
              className="flex flex-col gap-4 rounded-xl border border-white/10 bg-surface p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  isCompleted
                    ? 'bg-success/10 text-success'
                    : 'bg-panel text-muted'
                }`}>
                  {isCompleted ? <Check size={19} /> : <Clock3 size={19} />}
                </div>

                <div>
                  <h3 className={`font-semibold ${
                    isCompleted ? 'text-muted line-through' : 'text-text'
                  }`}>
                    {quest.title}
                  </h3>

                  <p className="mt-1 text-sm leading-5 text-muted">
                    {quest.description}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                    <span className="capitalize text-muted">
                      {quest.domainId}
                    </span>

                    <span className={difficultyColors[quest.difficulty]}>
                      {quest.difficulty}
                    </span>

                    <span className="font-semibold text-primary">
                      +{quest.xpReward} XP
                    </span>
                  </div>
                </div>
              </div>

              <span className={`self-start rounded-lg px-3 py-1.5 text-xs font-semibold sm:self-center ${
                isCompleted
                  ? 'bg-success/10 text-success'
                  : 'bg-panel text-muted'
              }`}>
                {isCompleted ? 'Completed' : 'Available'}
              </span>
            </div>
          )
        })}

        {dailyQuests.length === 0 && (
          <div className="rounded-xl border border-dashed border-white/15 bg-surface p-8 text-center">
            <Target size={26} className="mx-auto text-muted" />

            <p className="mt-3 font-medium text-text">
              No objectives selected yet
            </p>

            <p className="mt-1 text-sm text-muted">
              Build your daily plan when quest management becomes available.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default DailyObjectives
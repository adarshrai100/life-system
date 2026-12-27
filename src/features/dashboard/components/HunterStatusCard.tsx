import { Shield, Zap } from 'lucide-react'
import type { PlayerProfile } from '../../../types/player'

interface HunterStatusCardProps {
  player: PlayerProfile
}

function HunterStatusCard({ player }: HunterStatusCardProps) {
  const { identity, progression } = player

  const xpPercentage =
    (progression.currentXp / progression.xpToNextLevel) * 100

  return (
    <section className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-panel via-surface to-background p-6 sm:p-8">
      <div className="relative z-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
              <Shield size={34} strokeWidth={1.5} />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                Hunter Profile
              </p>

              <h2 className="mt-1 text-2xl font-bold text-text">
                {identity.hunterName}
              </h2>

              <p className="mt-1 text-sm text-muted">
                {identity.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start rounded-xl border border-primary/20 bg-primary/10 px-4 py-3 sm:self-center">
            <Zap size={22} className="text-primary" />

            <div>
              <p className="text-xs uppercase tracking-wider text-muted">
                Hunter Rank
              </p>

              <p className="text-xl font-bold text-primary">
                {progression.rank}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <div className="mb-3 flex items-end justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted">
                Player Level
              </p>

              <p className="mt-1 text-3xl font-bold text-text">
                LV. {progression.level}
              </p>
            </div>

            <p className="text-sm font-medium text-muted">
              {progression.currentXp} / {progression.xpToNextLevel} XP
            </p>
          </div>

          <div
            className="h-3 overflow-hidden rounded-full bg-background"
            role="progressbar"
            aria-label="Level experience progress"
            aria-valuenow={progression.currentXp}
            aria-valuemin={0}
            aria-valuemax={progression.xpToNextLevel}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-700"
              style={{ width: `${Math.min(xpPercentage, 100)}%` }}
            />
          </div>

          <p className="mt-2 text-right text-xs text-muted">
            {progression.xpToNextLevel - progression.currentXp} XP to next level
          </p>
        </div>
      </div>

      <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
    </section>
  )
}

export default HunterStatusCard
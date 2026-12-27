import {
  Dumbbell,
  HeartPulse,
  GraduationCap,
  BriefcaseBusiness,
  Palette,
  Wallet,
  Users,
  ShieldCheck,
  Compass,
} from 'lucide-react'

import type { DomainRecord, DomainId } from '../../../types/domain'

interface DomainOverviewProps {
  domains: DomainRecord[]
}

const domainIcons = {
  fitness: Dumbbell,
  health: HeartPulse,
  learning: GraduationCap,
  career: BriefcaseBusiness,
  creativity: Palette,
  finance: Wallet,
  social: Users,
  discipline: ShieldCheck,
  personal: Compass,
}

const domainColors: Record<DomainId, string> = {
  fitness: 'text-domain-fitness bg-domain-fitness/10',
  health: 'text-domain-health bg-domain-health/10',
  learning: 'text-domain-learning bg-domain-learning/10',
  career: 'text-domain-career bg-domain-career/10',
  creativity: 'text-domain-creativity bg-domain-creativity/10',
  finance: 'text-domain-finance bg-domain-finance/10',
  social: 'text-domain-social bg-domain-social/10',
  discipline: 'text-domain-discipline bg-domain-discipline/10',
  personal: 'text-domain-personal bg-domain-personal/10',
}

function DomainOverview({ domains }: DomainOverviewProps) {
  return (
    <section>
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Character Development
        </p>

        <h2 className="mt-2 text-xl font-bold text-text">
          Life Domains
        </h2>

        <p className="mt-1 text-sm text-muted">
          Track your progression across nine areas of life.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {domains.map((domain) => {
          const Icon = domainIcons[domain.definition.id]
          const color = domainColors[domain.definition.id]

          return (
            <div
              key={domain.definition.id}
              className="rounded-xl border border-white/10 bg-surface p-5 transition-colors hover:border-primary/30"
            >
              <div className="flex items-start justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
                  <Icon size={21} />
                </div>

                <span className="rounded-lg border border-white/10 bg-panel px-3 py-1 text-xs font-semibold text-muted">
                  LV. {domain.progress.level}
                </span>
              </div>

              <h3 className="mt-4 font-semibold text-text">
                {domain.definition.name}
              </h3>

              <p className="mt-1 min-h-10 text-sm leading-5 text-muted">
                {domain.definition.description}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                <div>
                  <p className="text-lg font-bold text-text">
                    {domain.progress.totalXp.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted">Domain XP</p>
                </div>

                <div>
                  <p className="text-lg font-bold text-text">
                    {domain.progress.activeGoals}
                  </p>
                  <p className="text-xs text-muted">Active Goals</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default DomainOverview
import {
  Dumbbell,
  HeartPulse,
  Brain,
  ShieldCheck,
  Lightbulb,
  Trophy,
  Users,
} from 'lucide-react'

import type {
  AttributeRecord,
  AttributeId,
} from '../../../types/attribute'

interface AttributeOverviewProps {
  attributes: AttributeRecord[]
}

const attributeIcons = {
  strength: Dumbbell,
  vitality: HeartPulse,
  intelligence: Brain,
  discipline: ShieldCheck,
  creativity: Lightbulb,
  mastery: Trophy,
  connection: Users,
}

const attributeColors: Record<AttributeId, string> = {
  strength: 'text-orange-400',
  vitality: 'text-green-400',
  intelligence: 'text-blue-400',
  discipline: 'text-amber-400',
  creativity: 'text-purple-400',
  mastery: 'text-cyan-400',
  connection: 'text-pink-400',
}

function AttributeOverview({ attributes }: AttributeOverviewProps) {
  return (
    <section>
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Hunter Development
        </p>

        <h2 className="mt-2 text-xl font-bold text-text">
          Attributes
        </h2>

        <p className="mt-1 text-sm text-muted">
          Your character's seven core capabilities.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {attributes.map((attribute) => {
          const id = attribute.definition.id
          const Icon = attributeIcons[id]
          const color = attributeColors[id]

          const { level, currentXp, xpToNextLevel } =
            attribute.progress

          const percentage =
            xpToNextLevel > 0
              ? Math.min((currentXp / xpToNextLevel) * 100, 100)
              : 0

          return (
            <div
              key={id}
              className="rounded-xl border border-white/10 bg-surface p-5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-panel ${color}`}>
                    <Icon size={21} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-text">
                      {attribute.definition.name}
                    </h3>

                    <p className="text-xs text-muted">
                      Level {level}
                    </p>
                  </div>
                </div>

                <span className="text-sm font-semibold text-muted">
                  {currentXp} / {xpToNextLevel} XP
                </span>
              </div>

              <div
                className="mt-5 h-2 overflow-hidden rounded-full bg-background"
                role="progressbar"
                aria-label={`${attribute.definition.name} experience progress`}
                aria-valuenow={currentXp}
                aria-valuemin={0}
                aria-valuemax={xpToNextLevel}
              >
                <div
                  className={`h-full rounded-full bg-current ${color} transition-all duration-700`}
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <p className="mt-3 text-xs leading-5 text-muted">
                {attribute.definition.description}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default AttributeOverview
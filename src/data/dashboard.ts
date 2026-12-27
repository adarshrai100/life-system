
import type { DashboardData } from '../features/dashboard/types/dashboard'
import { domains } from './domains'
import { attributes } from './attributes'

export const initialDashboardData: DashboardData = {
  player: {
    identity: {
      realName: 'Player',
      hunterName: 'The Wanderer',
      title: 'New Awakening',
    },
    progression: {
      level: 1,
      currentXp: 0,
      xpToNextLevel: 100,
      totalXp: 0,
      rank: 'E',
    },
  },

  summary: {
    completedQuestsToday: 0,
    totalQuestsToday: 0,
    totalPlayerXp: 0,
    upcomingMilestones: 0,
  },

  domains: domains.map((definition) => ({
    definition,
    progress: {
      domainId: definition.id,
      totalXp: 0,
      level: 1,
      completedMilestones: 0,
      activeGoals: 0,
    },
  })),

  attributes: attributes.map((definition) => ({
    definition,
    progress: {
      attributeId: definition.id,
      level: 1,
      currentXp: 0,
      xpToNextLevel: 100,
      totalXp: 0,
    },
  })),
}

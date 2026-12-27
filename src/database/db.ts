
import Dexie, { type EntityTable } from 'dexie'

import type { DomainDefinition, DomainProgress } from '../types/domain'
import type { AttributeDefinition, AttributeProgress } from '../types/attribute'
import type { Goal } from '../types/goal'
import type { GoalProgressEntry } from '../types/goal-progress'
import type { Subdomain } from '../types/subdomain'
import type { SkillDefinition, SkillAssessment } from '../types/skill'
import type { DaySession, DailyReview } from '../types/day-session'
import type { XpTransaction } from '../types/xp-transaction'
import type { Milestone } from '../types/milestone'
import type { Reward } from '../types/reward'
import type { Quest } from '../features/quests/types/quest'
import type { QuestOccurrence } from '../features/quests/types/quest-occurrence'
import type { ActivityRecord } from '../features/dashboard/types/activity'
import type { PlayerProfile } from '../types/player'
import type { GoalMeasurement } from '../types/goal'
import type { QuestGoalLink } from '../types/quest-goal-link'

interface PlayerProfileRecord extends PlayerProfile {
  id: string
}

interface AppSetting {
  id: string
  value: unknown
  updatedAt: string
}

class LifeSystemDatabase extends Dexie {
  playerProfiles!: EntityTable<PlayerProfileRecord, 'id'>

  domains!: EntityTable<DomainDefinition, 'id'>
  domainProgress!: EntityTable<DomainProgress, 'domainId'>

  subdomains!: EntityTable<Subdomain, 'id'>

  attributes!: EntityTable<AttributeDefinition, 'id'>
  attributeProgress!: EntityTable<AttributeProgress, 'attributeId'>

  goals!: EntityTable<Goal, 'id'>
  goalMeasurements!: EntityTable<GoalMeasurement, 'id'>
  goalProgress!: EntityTable<GoalProgressEntry, 'id'>

  skillDefinitions!: EntityTable<SkillDefinition, 'id'>
  skillAssessments!: EntityTable<SkillAssessment, 'id'>

  questDefinitions!: EntityTable<Quest, 'id'>
  questOccurrences!: EntityTable<QuestOccurrence, 'id'>
  questGoalLinks!: EntityTable<QuestGoalLink, 'id'>

  daySessions!: EntityTable<DaySession, 'id'>
  dailyReviews!: EntityTable<DailyReview, 'id'>

  xpTransactions!: EntityTable<XpTransaction, 'id'>

  milestones!: EntityTable<Milestone, 'id'>
  rewards!: EntityTable<Reward, 'id'>

  activityRecords!: EntityTable<ActivityRecord, 'id'>

  appSettings!: EntityTable<AppSetting, 'id'>

  constructor() {
    super('LifeSystemDB')

    this.version(1).stores({
      playerProfiles: 'id',

      domains: 'id',
      domainProgress: 'domainId',

      subdomains: 'id, domainId',

      attributes: 'id',
      attributeProgress: 'attributeId',

      goals: 'id, domainId, subdomainId, parentGoalId, status, progressMode',
      goalMeasurements: 'id, goalId, measurementType, updateMethod',
      goalProgress: 'id, goalId, measurementId, source, createdAt',

      skillDefinitions: 'id, domainId, subdomainId, isBaseline',
      skillAssessments: 'id, skillId, status',

      questDefinitions: 'id, domainId, type, status',
      questOccurrences: 'id, questId, daySessionId, status',
      questGoalLinks: 'id, questId, goalId, measurementId, isActive',

      daySessions: 'id, status, localDate, startedAt',
      dailyReviews: 'id, daySessionId, reviewedAt',

      xpTransactions: 'id, type, sourceId, &questOccurrenceId, relatedTransactionId, createdAt',

      milestones: 'id, domainId, goalId, parentMilestoneId, status',

      rewards: 'id, category, status',

      activityRecords: 'id, type, domainId, createdAt',

      appSettings: 'id',
    })
  }
}

export const db = new LifeSystemDatabase()

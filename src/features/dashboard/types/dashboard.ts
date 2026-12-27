
import type { PlayerProfile } from '../../../types/player'
import type { DomainRecord } from '../../../types/domain'
import type { AttributeRecord } from '../../../types/attribute'

export interface DashboardSummary {
  completedQuestsToday: number
  totalQuestsToday: number
  totalPlayerXp: number
  upcomingMilestones: number
}

export interface DashboardData {
  player: PlayerProfile
  summary: DashboardSummary
  domains: DomainRecord[]
  attributes: AttributeRecord[]
}

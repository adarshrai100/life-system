import type { DomainId } from '../../../types/domain'

export type ActivityType =
  | 'quest-completed'
  | 'milestone-completed'
  | 'level-up'
  | 'attribute-progress'
  | 'xp-adjustment'

export interface ActivityRecord {
  id: string
  type: ActivityType
  title: string
  description: string
  domainId?: DomainId
  xpEarned?: number
  createdAt: string
}
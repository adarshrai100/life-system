
import type { DomainId } from './domain'

export type MilestoneStatus =
  | 'locked'
  | 'available'
  | 'in-progress'
  | 'completed'
  | 'skipped'

export interface Milestone {
  id: string

  title: string
  description: string

  domainId: DomainId
  goalId?: string
  parentMilestoneId?: string

  status: MilestoneStatus

  targetDate?: string
  completedAt?: string

  xpReward: number

  createdAt: string
  updatedAt: string
}

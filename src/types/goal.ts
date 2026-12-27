
import type { DomainId } from './domain'

export type GoalStatus =
  | 'not-started'
  | 'active'
  | 'paused'
  | 'completed'
  | 'archived'

export type GoalProgressMode =
  | 'independent'
  | 'aggregated'
  | 'hybrid'

export type GoalMeasurementType =
  | 'count'
  | 'level'
  | 'percentage'
  | 'numeric'
  | 'duration'
  | 'completion'
  | 'milestone'

export type GoalUpdateMethod =
  | 'manual'
  | 'quest-linked'
  | 'hybrid'

export interface Goal {
  id: string
  title: string
  description: string

  domainId: DomainId
  subdomainId?: string
  parentGoalId?: string

  status: GoalStatus
  progressMode: GoalProgressMode

  startDate?: string
  targetDate?: string

  createdAt: string
  updatedAt: string
}

export interface GoalMeasurement {
  id: string
  goalId: string

  name: string
  measurementType: GoalMeasurementType

  currentValue: number
  targetValue: number
  unit: string

  updateMethod: GoalUpdateMethod

  createdAt: string
  updatedAt: string
}

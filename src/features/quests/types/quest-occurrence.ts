
import type { DomainId } from '../../../types/domain'
import type { QuestType, QuestDifficulty } from './quest'

export type QuestOccurrenceStatus =
  | 'available'
  | 'in-progress'
  | 'completed'
  | 'skipped'
  | 'carried-forward'

export interface QuestOccurrence {
  id: string

  questId: string
  daySessionId: string

  title: string
  description: string

  domainId: DomainId
  type: QuestType
  difficulty: QuestDifficulty

  xpReward: number

  status: QuestOccurrenceStatus

  progress: number
  target: number

  completedAt?: string
  completionConfirmed: boolean

  createdAt: string
}

import type { DomainId } from '../../../types/domain'

export type QuestType =
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'milestone'
  | 'boss'

export type QuestDifficulty =
  | 'trivial'
  | 'easy'
  | 'normal'
  | 'challenging'
  | 'hard'
  | 'exceptional'

export type QuestStatus =
  | 'available'
  | 'in-progress'
  | 'completed'
  | 'archived'

export interface Quest {
  id: string
  title: string
  description: string
  domainId: DomainId
  type: QuestType
  difficulty: QuestDifficulty
  status: QuestStatus
  xpReward: number
  progress: number
  target: number
  scheduledDate?: string
  dueDate?: string
  parentQuestId?: string
  notes?: string
}
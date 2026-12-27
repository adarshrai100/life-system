
export type DaySessionStatus =
  | 'active'
  | 'review-pending'
  | 'closed'
  | 'missed'

export interface DaySession {
  id: string

  status: DaySessionStatus

  startedAt: string
  closedAt?: string

  timezone: string
  localDate: string

  notes?: string

  createdAt: string
  updatedAt: string
}

export interface DailyReview {
  id: string
  daySessionId: string

  reviewedAt: string

  completedQuestCount: number
  incompleteQuestCount: number
  carriedQuestCount: number

  playerXpReviewed: boolean
  domainProgressReviewed: boolean
  attributeProgressReviewed: boolean

  notes?: string
}

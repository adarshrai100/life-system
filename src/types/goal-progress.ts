
export type GoalProgressSource =
  | 'manual'
  | 'quest'
  | 'milestone'
  | 'correction'

export interface GoalProgressEntry {
  id: string

  goalId: string
  measurementId: string

  previousValue: number
  newValue: number
  changeAmount: number

  source: GoalProgressSource
  sourceId?: string

  note?: string

  createdAt: string
}

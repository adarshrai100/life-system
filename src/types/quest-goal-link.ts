
export interface QuestGoalLink {
  id: string

  questId: string
  goalId: string
  measurementId: string

  progressPerCompletion: number

  isActive: boolean

  createdAt: string
  updatedAt: string
}

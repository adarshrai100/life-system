
export type RewardCategory =
  | 'title'
  | 'avatar'
  | 'cosmetic'
  | 'real-life'
  | 'other'

export type RewardStatus =
  | 'locked'
  | 'available'
  | 'redeemed'

export interface Reward {
  id: string

  name: string
  description: string

  category: RewardCategory
  status: RewardStatus

  xpCost?: number
  requiredLevel?: number
  requiredRank?: string

  redeemedAt?: string

  createdAt: string
  updatedAt: string
}

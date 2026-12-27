
export type AttributeId =
  | 'strength'
  | 'vitality'
  | 'intelligence'
  | 'discipline'
  | 'creativity'
  | 'mastery'
  | 'connection'

export interface AttributeDefinition {
  id: AttributeId
  name: string
  description: string
  icon: string
}

export interface AttributeProgress {
  attributeId: AttributeId
  level: number
  currentXp: number
  xpToNextLevel: number
  totalXp: number
}

export interface AttributeRecord {
  definition: AttributeDefinition
  progress: AttributeProgress
}

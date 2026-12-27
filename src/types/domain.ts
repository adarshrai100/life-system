
export type DomainId =
  | 'fitness'
  | 'health'
  | 'learning'
  | 'career'
  | 'creativity'
  | 'finance'
  | 'social'
  | 'discipline'
  | 'personal'

export interface DomainDefinition {
  id: DomainId
  name: string
  description: string
  accent: string
  icon: string
}

export interface DomainProgress {
  domainId: DomainId
  totalXp: number
  level: number
  completedMilestones: number
  activeGoals: number
}

export interface DomainRecord {
  definition: DomainDefinition
  progress: DomainProgress
}

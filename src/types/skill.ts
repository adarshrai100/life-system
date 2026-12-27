
import type { DomainId } from './domain'

export type SkillAssessmentStatus =
  | 'not-assessed'
  | 'in-progress'
  | 'assessed'
  | 'not-applicable'
  | 'excluded'

export type SkillVerificationLevel =
  | 'self-reported'
  | 'assessment-backed'
  | 'evidence-backed'

export interface SkillBenchmark {
  level: number
  name: string
  description: string
  targetValue?: number
  unit?: string
}

export interface SkillDefinition {
  id: string
  name: string
  description: string
  domainId: DomainId
  subdomainId?: string
  isBaseline: boolean
  benchmarks: SkillBenchmark[]
}

export interface SkillAssessment {
  id: string
  skillId: string
  status: SkillAssessmentStatus
  currentLevel: number
  verificationLevel?: SkillVerificationLevel
  assessedAt?: string
  evidenceNotes?: string
  evidenceUrls?: string[]
}

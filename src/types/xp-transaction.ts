
import type { DomainId } from './domain'
import type { AttributeId } from './attribute'

export type XpTransactionType =
  | 'quest-completion'
  | 'milestone-completion'
  | 'manual-adjustment'
  | 'correction'
  | 'reversal'

export interface XpTransaction {
  id: string

  type: XpTransactionType

  sourceId?: string
  relatedTransactionId?: string

  playerXp: number
  domainXp: number
  attributeXp: Partial<Record<AttributeId, number>>

  domainId?: DomainId

  description: string
  reason?: string

  questOccurrenceId?: string

  createdAt: string
}

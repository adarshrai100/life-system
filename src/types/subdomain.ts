
import type { DomainId } from './domain'

export interface Subdomain {
  id: string
  domainId: DomainId

  name: string
  description: string

  sortOrder: number
  isActive: boolean

  createdAt: string
  updatedAt: string
}

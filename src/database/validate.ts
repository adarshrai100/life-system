
import { db } from './db'

export interface DatabaseValidationResult {
  isValid: boolean
  errors: string[]
}

export async function validateDatabase(): Promise<DatabaseValidationResult> {
  const errors: string[] = []

  const [
    playerCount,
    domainCount,
    domainProgressCount,
    attributeCount,
    attributeProgressCount,
  ] = await Promise.all([
    db.playerProfiles.count(),
    db.domains.count(),
    db.domainProgress.count(),
    db.attributes.count(),
    db.attributeProgress.count(),
  ])

  if (playerCount === 0) {
    errors.push('Player profile is missing.')
  }

  if (domainCount !== 9) {
    errors.push(`Expected 9 domains, found ${domainCount}.`)
  }

  if (domainProgressCount !== 9) {
    errors.push(
      `Expected 9 domain progress records, found ${domainProgressCount}.`,
    )
  }

  if (attributeCount !== 7) {
    errors.push(`Expected 7 attributes, found ${attributeCount}.`)
  }

  if (attributeProgressCount !== 7) {
    errors.push(
      `Expected 7 attribute progress records, found ${attributeProgressCount}.`,
    )
  }

  const domains = await db.domains.toArray()
  const domainProgress = await db.domainProgress.toArray()

  for (const domain of domains) {
    const hasProgress = domainProgress.some(
      (progress) => progress.domainId === domain.id,
    )

    if (!hasProgress) {
      errors.push(`Missing progress record for domain: ${domain.id}.`)
    }
  }

  const attributes = await db.attributes.toArray()
  const attributeProgress = await db.attributeProgress.toArray()

  for (const attribute of attributes) {
    const hasProgress = attributeProgress.some(
      (progress) => progress.attributeId === attribute.id,
    )

    if (!hasProgress) {
      errors.push(
        `Missing progress record for attribute: ${attribute.id}.`,
      )
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}

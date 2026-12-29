
import type { DatabaseBackup } from './backup'

const expectedTables: Record<string, string> = {
  playerProfiles: 'id',
  domains: 'id',
  domainProgress: 'domainId',
  subdomains: 'id',
  attributes: 'id',
  attributeProgress: 'attributeId',
  goals: 'id',
  goalMeasurements: 'id',
  goalProgress: 'id',
  skillDefinitions: 'id',
  skillAssessments: 'id',
  questDefinitions: 'id',
  questOccurrences: 'id',
  questGoalLinks: 'id',
  daySessions: 'id',
  dailyReviews: 'id',
  xpTransactions: 'id',
  milestones: 'id',
  rewards: 'id',
  activityRecords: 'id',
  appSettings: 'id',
}

export interface BackupValidationResult {
  isValid: boolean
  errors: string[]
}

export function validateDatabaseBackup(
  value: unknown,
): BackupValidationResult {
  const errors: string[] = []

  if (typeof value !== 'object' || value === null) {
    return {
      isValid: false,
      errors: ['Backup must be a valid JSON object.'],
    }
  }

  const backup = value as Partial<DatabaseBackup>

  if (backup.formatVersion !== 1) {
    errors.push('Unsupported backup format version.')
  }

  if (backup.databaseName !== 'LifeSystemDB') {
    errors.push('Backup database name is invalid.')
  }

  if (
    typeof backup.exportedAt !== 'string' ||
    Number.isNaN(Date.parse(backup.exportedAt))
  ) {
    errors.push('Backup export timestamp is invalid.')
  }

  if (
    typeof backup.tables !== 'object' ||
    backup.tables === null ||
    Array.isArray(backup.tables)
  ) {
    errors.push('Backup tables are missing or invalid.')

    return { isValid: false, errors }
  }

  const tables = backup.tables as Record<string, unknown[]>

  for (const [tableName, primaryKey] of Object.entries(expectedTables)) {
    const records = tables[tableName]

    if (!Array.isArray(records)) {
      errors.push(`Missing or invalid table: ${tableName}.`)
      continue
    }

    const seenIds = new Set<string>()

    for (const [index, record] of records.entries()) {
      if (
        typeof record !== 'object' ||
        record === null ||
        Array.isArray(record)
      ) {
        errors.push(
          `Invalid record in ${tableName} at position ${index}.`,
        )
        continue
      }

      const recordData = record as Record<string, unknown>
      const id = recordData[primaryKey]

      if (typeof id !== 'string' || id.length === 0) {
        errors.push(
          `Missing primary key "${primaryKey}" in ${tableName} at position ${index}.`,
        )
        continue
      }

      if (seenIds.has(id)) {
        errors.push(
          `Duplicate primary key "${id}" found in ${tableName}.`,
        )
      }

      seenIds.add(id)
    }

    // Ensure each quest occurrence has at most one XP transaction.
    if (tableName === 'xpTransactions') {
      const seenOccurrences = new Set<string>()

      for (const record of records) {
        if (
          typeof record !== 'object' ||
          record === null ||
          Array.isArray(record)
        ) {
          continue
        }

        const transaction = record as Record<string, unknown>
        const occurrenceId = transaction.questOccurrenceId

        if (occurrenceId === undefined) {
          continue
        }

        if (
          typeof occurrenceId !== 'string' ||
          occurrenceId.length === 0
        ) {
          errors.push(
            'Invalid quest occurrence ID in XP transactions.',
          )
          continue
        }

        if (seenOccurrences.has(occurrenceId)) {
          errors.push(
            `Duplicate XP award for quest occurrence: ${occurrenceId}.`,
          )
        }

        seenOccurrences.add(occurrenceId)
      }
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}

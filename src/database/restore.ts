
import { db } from './db'
import type { DatabaseBackup } from './backup'
import { validateDatabaseBackup } from './backup-validation'

export async function restoreDatabaseBackup(
  value: unknown,
  confirmReplacement: boolean,
): Promise<void> {
  if (!confirmReplacement) {
    throw new Error(
      'Database replacement requires explicit confirmation.',
    )
  }

  const validation = validateDatabaseBackup(value)

  if (!validation.isValid) {
    throw new Error(
      `Backup validation failed: ${validation.errors.join(' ')}`,
    )
  }

  const backup = value as DatabaseBackup

  const tables = Object.fromEntries(
    backup.tables && Object.entries(backup.tables),
  )

  await db.transaction(
    'rw',
    db.tables,
    async () => {
      for (const table of db.tables) {
        const records = tables[table.name]

        await table.clear()

        if (records.length > 0) {
          await table.bulkAdd(records)
        }
      }
    },
  )
}

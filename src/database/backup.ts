
import { db } from './db'

export interface DatabaseBackup {
  formatVersion: 1
  databaseName: string
  exportedAt: string
  tables: Record<string, unknown[]>
}

export async function createDatabaseBackup(): Promise<DatabaseBackup> {
  const tableEntries = await Promise.all(
    db.tables.map(async (table) => {
      return [table.name, await table.toArray()] as const
    }),
  )

  return {
    formatVersion: 1,
    databaseName: db.name,
    exportedAt: new Date().toISOString(),
    tables: Object.fromEntries(tableEntries),
  }
}

export async function downloadDatabaseBackup(): Promise<void> {
  const backup = await createDatabaseBackup()

  const json = JSON.stringify(backup, null, 2)

  const blob = new Blob([json], {
    type: 'application/json',
  })

  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')

  const date = new Date().toISOString().slice(0, 10)

  link.href = url
  link.download = `life-system-backup-${date}.json`

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

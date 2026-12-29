
import { useState } from 'react'

import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'
import MobileNav from './components/layout/MobileNav'
import DashboardPage from './features/dashboard/DashboardPage'
import { downloadDatabaseBackup } from './database/backup'
import { validateDatabaseBackup } from './database/backup-validation'

function App() {
  const [activePage, setActivePage] = useState('Home')
  const [validationMessage, setValidationMessage] = useState('')
  const [isValidating, setIsValidating] = useState(false)

  async function handleBackupValidation(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const file = event.target.files?.[0]

    if (!file) return

    setIsValidating(true)
    setValidationMessage('')

    try {
      const contents = await file.text()
      const backup: unknown = JSON.parse(contents)
      const result = validateDatabaseBackup(backup)

      if (result.isValid) {
        setValidationMessage('Backup validation passed. No database changes were made.')
      } else {
        setValidationMessage(
          `Backup validation failed: ${result.errors.join(' ')}`,
        )
      }
    } catch {
      setValidationMessage(
        'Unable to read backup. The file may contain invalid JSON.',
      )
    } finally {
      setIsValidating(false)
      event.target.value = ''
    }
  }

  return (
    <div className="min-h-screen bg-background text-text">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <div className="min-h-screen lg:pl-64">
        <Header activePage={activePage} />

        <main className="px-5 py-8 pb-28 lg:px-8 lg:pb-10">
          <div className="mx-auto max-w-7xl">

            {activePage === 'Home' && (
              <div className="mb-6 flex flex-wrap justify-end gap-3">
                <button
                  onClick={() => {
                    void downloadDatabaseBackup().catch((error) => {
                      console.error('Backup export failed:', error)
                    })
                  }}
                  className="rounded-lg border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition hover:bg-primary/20"
                >
                  Export Database Backup
                </button>

                <label className="cursor-pointer rounded-lg border border-white/10 bg-surface px-4 py-2 text-sm font-medium text-text transition hover:bg-panel">
                  {isValidating ? 'Validating...' : 'Validate Backup'}
                  <input
                    type="file"
                    accept=".json,application/json"
                    onChange={handleBackupValidation}
                    disabled={isValidating}
                    className="hidden"
                  />
                </label>
              </div>
            )}

            {validationMessage && activePage === 'Home' && (
              <div
                role="status"
                className="mb-6 rounded-xl border border-white/10 bg-surface p-4 text-sm text-text"
              >
                {validationMessage}
              </div>
            )}

            {activePage === 'Home' ? (
              <DashboardPage />
            ) : (
              <div className="rounded-2xl border border-white/10 bg-surface p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                  System Development
                </p>

                <h1 className="mt-3 text-2xl font-bold">
                  {activePage}
                </h1>

                <p className="mt-2 text-sm text-muted">
                  This section is scheduled for a future development milestone.
                </p>
              </div>
            )}

          </div>
        </main>
      </div>

      <MobileNav
        activePage={activePage}
        onNavigate={setActivePage}
      />
    </div>
  )
}

export default App

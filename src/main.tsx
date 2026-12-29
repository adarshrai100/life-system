
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
import App from './App.tsx'
import { initializeDatabase } from './database/initialize'
import { validateDatabase } from './database/validate'

const root = createRoot(document.getElementById('root')!)

async function startApp() {
  try {
    await initializeDatabase()

    const validation = await validateDatabase()

    if (!validation.isValid) {
    throw new Error(
      `Database validation failed: ${validation.errors.join(' ')}`
    )
}

    root.render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
  } catch (error) {
    console.error('Life System initialization failed:', error)

    root.render(
      <div className="flex min-h-screen items-center justify-center bg-background p-6 text-center text-text">
        <div>
          <h1 className="text-xl font-bold">System Initialization Failed</h1>
          <p className="mt-2 text-sm text-muted">
            Unable to initialize local database. Check the console for details.
          </p>
        </div>
      </div>,
    )
  }
}

startApp()

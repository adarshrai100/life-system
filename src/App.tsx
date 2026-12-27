import { useState } from 'react'

import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'
import MobileNav from './components/layout/MobileNav'
import DashboardPage from './features/dashboard/DashboardPage'

function App() {
  const [activePage, setActivePage] = useState('Home')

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
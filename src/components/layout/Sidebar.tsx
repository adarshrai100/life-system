
import {
  LayoutDashboard,
  Target,
  UserRound,
  Gift,
  ChartNoAxesCombined,
  Shield,
} from 'lucide-react'

const navigation = [
  { label: 'Home', icon: LayoutDashboard },
  { label: 'Quests', icon: Target },
  { label: 'Player', icon: UserRound },
  { label: 'Rewards', icon: Gift },
  { label: 'Stats', icon: ChartNoAxesCombined },
]

interface SidebarProps {
  activePage: string
  onNavigate: (page: string) => void
}

function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-white/10 bg-surface lg:flex lg:flex-col">
      <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
          <Shield size={23} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-wide">LIFE SYSTEM</h1>
          <p className="text-xs tracking-widest text-muted">
            PERSONAL PROGRESSION
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-2 px-4 py-6">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-muted">
          Main Menu
        </p>

        {navigation.map(({ label, icon: Icon }) => (
          <button
            key={label}
            onClick={() => onNavigate(label)}
            aria-current={activePage === label ? 'page' : undefined}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
              activePage === label
                ? 'bg-primary/15 text-primary'
                : 'text-muted hover:bg-white/5 hover:text-text'
            }`}
          >
            <Icon size={19} />
            {label}
          </button>
        ))}
      </nav>

      <div className="border-t border-white/10 p-5">
        <p className="text-xs text-muted">SYSTEM VERSION</p>
        <p className="mt-1 text-sm font-medium">Life System 1.0</p>
      </div>
    </aside>
  )
}

export default Sidebar


import {
  LayoutDashboard,
  Target,
  UserRound,
  Gift,
  ChartNoAxesCombined,
} from 'lucide-react'

const navigation = [
  { label: 'Home', icon: LayoutDashboard },
  { label: 'Quests', icon: Target },
  { label: 'Player', icon: UserRound },
  { label: 'Rewards', icon: Gift },
  { label: 'Stats', icon: ChartNoAxesCombined },
]

interface MobileNavProps {
  activePage: string
  onNavigate: (page: string) => void
}

function MobileNav({ activePage, onNavigate }: MobileNavProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-white/10 bg-surface/95 px-2 pt-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
    >
      {navigation.map(({ label, icon: Icon }) => (
        <button
          key={label}
          onClick={() => onNavigate(label)}
          aria-current={activePage === label ? 'page' : undefined}
          className={`flex min-h-11 flex-col items-center justify-center gap-1 rounded-lg py-2 text-xs transition-colors ${
            activePage === label ? 'text-primary' : 'text-muted'
          }`}
        >
          <Icon size={20} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  )
}

export default MobileNav

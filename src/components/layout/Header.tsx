
import { Shield } from 'lucide-react'

interface HeaderProps {
  activePage: string
}

function Header({ activePage }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/10 bg-background/90 px-5 backdrop-blur-xl lg:px-8">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary lg:hidden">
          <Shield size={21} />
        </div>

        <div>
          <p className="text-sm font-semibold">{activePage}</p>
          <p className="hidden text-xs text-muted sm:block">
            Your personal progression system
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-full border border-success/20 bg-success/10 px-3 py-1.5">
        <span className="h-2 w-2 rounded-full bg-success" />
        <span className="text-xs font-medium text-success">
          System Online
        </span>
      </div>
    </header>
  )
}

export default Header

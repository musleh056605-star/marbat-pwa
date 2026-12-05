import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { L } from '../lib/i18n'
import { Home, MapPin, ClipboardList, User, Circle } from 'lucide-react'

const tabs = [
  { to: '/', icon: Home, labelKey: 'tab_home' as const },
  { to: '/horses', icon: Circle, labelKey: 'tab_horses' as const },
  { to: '/directory', icon: MapPin, labelKey: 'tab_directory' as const },
  { to: '/requests', icon: ClipboardList, labelKey: 'tab_requests' as const },
  { to: '/account', icon: User, labelKey: 'tab_account' as const },
]

export function OwnerLayout() {
  const { language } = useAuth()

  return (
    <div className="min-h-dvh bg-background flex flex-col">
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-divider safe-area-pb z-50">
        <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
          {tabs.map(({ to, icon: Icon, labelKey }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-2 py-1 min-w-[4rem] transition-colors ${
                  isActive ? 'text-gold' : 'text-muted'
                }`
              }
            >
              <Icon size={22} strokeWidth={1.8} />
              <span className="text-[10px] font-medium">{L(labelKey, language)}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}

import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useBandStore } from '../stores/band'
import { useAuthStore } from '../stores/auth'
import PendingInvitations from '../components/PendingInvitations'

const navItems = [
  { to: '/dashboard', label: 'Home', icon: '♪' },
  { to: '/dashboard/rehearsals', label: 'Rehearsals', icon: '⏱' },
  { to: '/dashboard/gigs', label: 'Gigs', icon: '★' },
  { to: '/dashboard/songs', label: 'Songs', icon: '♫' },
  { to: '/dashboard/setlists', label: 'Setlists', icon: '≡' },
  { to: '/dashboard/members', label: 'Members', icon: '♪' },
  { to: '/dashboard/tools', label: 'Tools', icon: '⚙' },
]

export default function DashboardLayout() {
  const activeBand = useBandStore((s) => s.activeBand)
  const setActive = useBandStore((s) => s.setActive)
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()

  function handleLogout() {
    setActive(null!)
    localStorage.removeItem('activeBandId')
    logout()
    navigate('/login')
  }

  return (
    <div className="flex min-h-screen bg-stage-bg">
      <aside className="fixed left-0 top-0 flex h-screen w-56 flex-col border-r border-stage-border bg-stage-surface">
        <div className="flex items-center gap-3 border-b border-stage-border px-5 py-4">
          <img src="/logo.png" alt="" className="w-8" />
          <span className="truncate text-sm font-medium text-stage-text">
            {activeBand?.name}
          </span>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/dashboard'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? 'bg-stage-gold/10 text-stage-gold'
                    : 'text-stage-muted hover:text-stage-text'
                }`
              }
            >
              <span className="w-5 text-center">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-stage-border p-3">
          <button
            onClick={handleLogout}
            className="w-full rounded-lg px-3 py-2 text-left text-sm text-stage-muted transition-colors hover:text-red-400"
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="ml-56 flex-1 p-8">
        <PendingInvitations />
        <Outlet />
      </main>
    </div>
  )
}

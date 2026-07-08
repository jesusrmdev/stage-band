import { useState } from 'react'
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
  { to: '/dashboard/settings', label: 'Settings', icon: '☰' },
]

export default function DashboardLayout() {
  const activeBand = useBandStore((s) => s.activeBand)
  const setActive = useBandStore((s) => s.setActive)
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  function handleLogout() {
    setActive(null!)
    localStorage.removeItem('activeBandId')
    logout()
    navigate('/login')
  }

  function closeMenu() {
    setMobileMenuOpen(false)
  }

  return (
    <div className="flex min-h-screen bg-stage-bg">
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={closeMenu}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-56 flex-col border-r border-stage-border bg-stage-surface transition-transform duration-200 lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center gap-1 border-b border-stage-border px-5 py-6">
          <img src="/logo.png" alt="" className="w-24" />
          <span className="text-sm font-medium text-stage-text text-center">
            {activeBand?.name}
          </span>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4" onClick={closeMenu}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/dashboard'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-base transition-colors ${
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
            onClick={() => { handleLogout(); closeMenu() }}
            className="w-full rounded-lg px-3 py-2 text-left text-base text-stage-muted transition-colors hover:text-red-400"
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 lg:ml-56 lg:p-8">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="mb-4 rounded-lg p-2 text-stage-muted transition-colors hover:text-stage-text lg:hidden"
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <PendingInvitations />
        <Outlet />
      </main>
    </div>
  )
}

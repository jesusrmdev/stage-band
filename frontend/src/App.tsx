import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './stores/auth'
import { useBandStore } from './stores/band'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import AuthLayout from './layouts/AuthLayout'
import DashboardLayout from './layouts/DashboardLayout'
import ProtectedRoute from './components/ProtectedRoute'
import BandSelector from './pages/bands/BandSelector'
import CreateBand from './pages/bands/CreateBand'
import DashboardHome from './pages/dashboard/DashboardHome'
import RehearsalList from './pages/rehearsals/RehearsalList'
import GigList from './pages/gigs/GigList'
import SongList from './pages/songs/SongList'
import MemberList from './pages/members/MemberList'
import GigSetlist from './pages/gigs/GigSetlist'
import ToolList from './pages/tools/ToolList'
import BandSettings from './pages/settings/BandSettings'

function App() {
  const init = useAuthStore((s) => s.init)
  const user = useAuthStore((s) => s.user)
  const loading = useAuthStore((s) => s.loading)
  const activeBand = useBandStore((s) => s.activeBand)
  const setActive = useBandStore((s) => s.setActive)
  const list = useBandStore((s) => s.list)

  useEffect(() => {
    init()
  }, [init])

  useEffect(() => {
    if (user) {
      list().then(() => {
        const savedId = localStorage.getItem('activeBandId')
        if (savedId) {
          const band = useBandStore.getState().bands.find((b) => b.id === savedId)
          if (band) {
            setActive(band)
          } else {
            localStorage.removeItem('activeBandId')
          }
        }
      })
    }
  }, [user])

  if (loading) return null

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route
            path="/login"
            element={user ? <Navigate to={activeBand ? '/dashboard' : '/bands'} replace /> : <Login />}
          />
          <Route
            path="/register"
            element={user ? <Navigate to={activeBand ? '/dashboard' : '/bands'} replace /> : <Register />}
          />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/bands" element={<BandSelector />} />
          <Route path="/bands/new" element={<CreateBand />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardHome />} />
            <Route path="/dashboard/rehearsals" element={<RehearsalList />} />
            <Route path="/dashboard/gigs" element={<GigList />} />
            <Route path="/dashboard/songs" element={<SongList />} />
            <Route path="/dashboard/members" element={<MemberList />} />
            <Route path="/dashboard/setlists" element={<GigSetlist />} />
            <Route path="/dashboard/tools" element={<ToolList />} />
            <Route path="/dashboard/settings" element={<BandSettings />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to={activeBand ? '/dashboard' : '/bands'} replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

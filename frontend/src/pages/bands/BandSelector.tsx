import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBandStore } from '../../stores/band'
import PendingInvitations from '../../components/PendingInvitations'

export default function BandSelector() {
  const navigate = useNavigate()
  const bands = useBandStore((s) => s.bands)
  const loading = useBandStore((s) => s.loading)
  const list = useBandStore((s) => s.list)
  const setActive = useBandStore((s) => s.setActive)

  useEffect(() => {
    list()
  }, [list])

  function selectBand(bandId: string) {
    const band = bands.find((b) => b.id === bandId)
    if (band) {
      setActive(band)
      localStorage.setItem('activeBandId', band.id)
      navigate('/dashboard')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-stage-bg p-4">
      <div className="w-full max-w-lg">
        <img src="/logo.png" alt="StageBand" className="mx-auto mb-12 w-64 sm:w-80" />

        <PendingInvitations />

        <h1 className="mb-8 text-center text-lg text-stage-muted">
          Select a band
        </h1>

        {loading ? (
          <p className="text-center text-stage-muted">Loading...</p>
        ) : bands.length === 0 ? (
          <div className="text-center">
            <p className="mb-6 text-stage-muted">No bands yet</p>
            <button
              onClick={() => navigate('/bands/new')}
              className="rounded-full border border-stage-gold bg-stage-bg px-6 py-3 text-sm font-medium text-stage-gold transition-colors hover:bg-stage-gold hover:text-black"
            >
              Create your first band
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {bands.map((band) => (
              <button
                key={band.id}
                onClick={() => selectBand(band.id)}
                className="w-full rounded-xl border border-stage-border bg-stage-surface px-5 py-4 text-left transition-colors hover:border-stage-gold"
              >
                <p className="text-stage-text font-medium">{band.name}</p>
                <p className="mt-1 text-sm text-stage-muted">
                  {band._count.members}{' '}
                  {band._count.members === 1 ? 'member' : 'members'}
                </p>
              </button>
            ))}
            <button
              onClick={() => navigate('/bands/new')}
              className="mt-4 w-full rounded-xl border border-dashed border-stage-border px-5 py-4 text-center text-stage-muted transition-colors hover:border-stage-gold hover:text-stage-gold"
            >
              + New band
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

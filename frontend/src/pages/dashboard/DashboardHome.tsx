import { useEffect } from 'react'
import { useBandStore } from '../../stores/band'
import { useRehearsalStore } from '../../stores/rehearsal'

export default function DashboardHome() {
  const activeBand = useBandStore((s) => s.activeBand)
  const upcoming = useRehearsalStore((s) => s.upcoming)
  const list = useRehearsalStore((s) => s.list)

  useEffect(() => {
    if (activeBand) list(activeBand.id, 'upcoming')
  }, [activeBand, list])

  const nextRehearsal = upcoming[0]

  return (
    <div>
      <h1 className="mb-1 text-xl text-stage-text">
        {activeBand?.name ?? 'Dashboard'}
      </h1>
      <p className="mb-10 text-sm text-stage-muted">
        Upcoming rehearsals and gigs at a glance
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border border-stage-border bg-stage-surface p-6">
          <h2 className="mb-1 text-sm font-medium text-stage-muted">
            Next rehearsal
          </h2>
          {nextRehearsal ? (
            <div className="mt-4">
              <p className="text-stage-text font-medium">
                {nextRehearsal.title || 'Rehearsal'}
              </p>
              <p className="mt-1 text-sm text-stage-muted">
                {new Date(nextRehearsal.date).toLocaleDateString('en-GB', {
                  weekday: 'short',
                  day: 'numeric',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          ) : (
            <p className="mt-4 text-stage-muted text-sm">
              No rehearsals scheduled
            </p>
          )}
        </div>

        <div className="rounded-xl border border-stage-border bg-stage-surface p-6">
          <h2 className="mb-1 text-sm font-medium text-stage-muted">
            Next gig
          </h2>
          <p className="mt-4 text-stage-muted text-sm">No gigs scheduled</p>
        </div>
      </div>
    </div>
  )
}

import { useEffect } from 'react'
import { useBandStore } from '../../stores/band'
import { useRehearsalStore } from '../../stores/rehearsal'
import { useGigStore } from '../../stores/gig'

export default function DashboardHome() {
  const activeBand = useBandStore((s) => s.activeBand)
  const upcomingRehearsals = useRehearsalStore((s) => s.upcoming)
  const upcomingGigs = useGigStore((s) => s.upcoming)
  const listRehearsals = useRehearsalStore((s) => s.list)
  const listGigs = useGigStore((s) => s.list)

  useEffect(() => {
    if (activeBand) {
      listRehearsals(activeBand.id, 'upcoming')
      listGigs(activeBand.id, 'upcoming')
    }
  }, [activeBand, listRehearsals, listGigs])

  const nextRehearsal = upcomingRehearsals[0]
  const nextGig = upcomingGigs[0]

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString('en-GB', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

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
                {formatDate(nextRehearsal.date)}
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
          {nextGig ? (
            <div className="mt-4">
              <p className="text-stage-text font-medium">{nextGig.title}</p>
              <p className="mt-1 text-sm text-stage-muted">
                {formatDate(nextGig.date)}
                {nextGig.venue ? ` · ${nextGig.venue}` : ''}
              </p>
            </div>
          ) : (
            <p className="mt-4 text-stage-muted text-sm">No gigs scheduled</p>
          )}
        </div>
      </div>
    </div>
  )
}

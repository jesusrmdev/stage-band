import { useBandStore } from '../../stores/band'

export default function DashboardHome() {
  const activeBand = useBandStore((s) => s.activeBand)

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
          <p className="mt-4 text-stage-muted text-sm">
            No rehearsals scheduled
          </p>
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

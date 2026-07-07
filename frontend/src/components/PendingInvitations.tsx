import { useEffect, useState } from 'react'
import { useMemberStore } from '../stores/member'
import { useBandStore } from '../stores/band'

export default function PendingInvitations() {
  const pendingInvitations = useMemberStore((s) => s.pendingInvitations)
  const loadInvitations = useMemberStore((s) => s.loadInvitations)
  const accept = useMemberStore((s) => s.accept)
  const reject = useMemberStore((s) => s.reject)
  const listBands = useBandStore((s) => s.list)

  useEffect(() => {
    loadInvitations()
  }, [loadInvitations])

  if (pendingInvitations.length === 0) return null

  return (
    <div className="space-y-2">
      {pendingInvitations.map((inv) => (
        <div
          key={inv.id}
          className="rounded-xl border border-stage-gold/30 bg-stage-gold/5 px-5 py-3"
        >
          <p className="text-sm text-stage-text">
            You've been invited to <strong>{inv.band.name}</strong> by{' '}
            {inv.invitedBy.name}
          </p>
          <div className="mt-3 flex gap-2">
            <button
              onClick={async () => {
                await accept(inv.token)
                await listBands()
              }}
              className="rounded-full bg-stage-gold px-4 py-1.5 text-xs font-medium text-black transition-opacity hover:opacity-90"
            >
              Accept
            </button>
            <button
              onClick={() => reject(inv.token)}
              className="rounded-full border border-stage-border bg-stage-bg px-4 py-1.5 text-xs text-stage-muted transition-colors hover:text-stage-text"
            >
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

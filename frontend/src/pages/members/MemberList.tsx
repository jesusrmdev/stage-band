import { useEffect, useState } from 'react'
import { useBandStore } from '../../stores/band'
import { useAuthStore } from '../../stores/auth'
import { useMemberStore } from '../../stores/member'
import InviteModal from './InviteModal'

export default function MemberList() {
  const activeBand = useBandStore((s) => s.activeBand)
  const currentUser = useAuthStore((s) => s.user)
  const members = useMemberStore((s) => s.members)
  const loading = useMemberStore((s) => s.loading)
  const list = useMemberStore((s) => s.list)
  const remove = useMemberStore((s) => s.remove)

  const [showInvite, setShowInvite] = useState(false)

  useEffect(() => {
    if (activeBand) list(activeBand.id)
  }, [activeBand, list])

  if (!activeBand) return null

  const currentMember = members.find((m) => m.userId === currentUser?.id)
  const isOwner = currentMember?.role === 'OWNER'

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-xl text-stage-text">Members</h1>
        {isOwner && (
          <button
            onClick={() => setShowInvite(true)}
            className="rounded-full border border-stage-gold bg-stage-bg px-4 py-2 text-sm text-stage-gold transition-colors hover:bg-stage-gold hover:text-black"
          >
            + Invite
          </button>
        )}
      </div>

      {loading ? (
        <p className="text-stage-muted text-sm">Loading...</p>
      ) : members.length === 0 ? (
        <p className="text-stage-muted text-sm">No members</p>
      ) : (
        <div className="space-y-3">
          {members.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between rounded-xl border border-stage-border bg-stage-surface px-5 py-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-stage-border text-sm text-stage-muted">
                  {member.user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-stage-text font-medium">
                    {member.user.name}
                    {member.role === 'OWNER' && (
                      <span className="ml-2 rounded-full bg-stage-gold/10 px-2 py-0.5 text-xs text-stage-gold">
                        Owner
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-stage-muted">{member.user.email}</p>
                </div>
              </div>
              {isOwner && member.role !== 'OWNER' && (
                <button
                  onClick={() => remove(activeBand.id, member.id)}
                  className="text-sm text-stage-muted transition-colors hover:text-red-400"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {showInvite && (
        <InviteModal
          bandId={activeBand.id}
          onClose={() => setShowInvite(false)}
        />
      )}
    </div>
  )
}

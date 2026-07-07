import { useState, type FormEvent } from 'react'
import { useMemberStore } from '../../stores/member'

interface Props {
  bandId: string
  onClose: () => void
}

export default function InviteModal({ bandId, onClose }: Props) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const invite = useMemberStore((s) => s.invite)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setSuccess(false)
    try {
      await invite(bandId, email)
      setSuccess(true)
      setEmail('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to invite')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-sm rounded-xl border border-stage-border bg-stage-surface p-6">
        <h2 className="mb-6 text-lg text-stage-text">Invite member</h2>

        {error && <p className="mb-4 text-sm text-red-400">{error}</p>}
        {success && (
          <p className="mb-4 text-sm text-green-400">Invitation sent!</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
            required
          />
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 rounded-full border border-stage-gold bg-stage-bg px-4 py-2.5 text-sm text-stage-gold transition-colors hover:bg-stage-gold hover:text-black"
            >
              Send invitation
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-full border border-stage-border bg-stage-bg px-4 py-2.5 text-sm text-stage-muted transition-colors hover:text-stage-text"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

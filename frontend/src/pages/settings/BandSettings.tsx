import { useState, useEffect, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBandStore } from '../../stores/band'
import { useAuthStore } from '../../stores/auth'
import * as memberService from '../../services/member'

type Tab = 'band' | 'profile' | 'danger'

export default function BandSettings() {
  const navigate = useNavigate()
  const activeBand = useBandStore((s) => s.activeBand)
  const update = useBandStore((s) => s.update)
  const removeBand = useBandStore((s) => s.removeBand)
  const transferOwnership = useBandStore((s) => s.transferOwnership)
  const leaveBand = useBandStore((s) => s.leaveBand)
  const user = useAuthStore((s) => s.user)
  const updateProfile = useAuthStore((s) => s.updateProfile)
  const changePassword = useAuthStore((s) => s.changePassword)

  const [tab, setTab] = useState<Tab>('band')

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [profileName, setProfileName] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [members, setMembers] = useState<memberService.Member[]>([])
  const [transferMemberId, setTransferMemberId] = useState('')
  const [confirmDelete, setConfirmDelete] = useState('')

  useEffect(() => {
    if (activeBand) {
      setName(activeBand.name)
      setDescription(activeBand.description || '')
    }
  }, [activeBand])

  useEffect(() => {
    if (user) setProfileName(user.name)
  }, [user])

  useEffect(() => {
    if (activeBand && tab === 'danger') {
      memberService.listMembers(activeBand.id).then(setMembers)
    }
  }, [activeBand, tab])

  async function handleBandSubmit(e: FormEvent) {
    e.preventDefault()
    if (!activeBand) return
    setError('')
    setSuccess('')
    try {
      await update(activeBand.id, { name, description: description || null })
      setSuccess('Band updated')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update band')
    }
  }

  async function handleProfileSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setSuccess('')
    try {
      await updateProfile(profileName)
      setSuccess('Profile updated')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update profile')
    }
  }

  async function handlePasswordSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setSuccess('')
    try {
      await changePassword(currentPassword, newPassword)
      setSuccess('Password updated')
      setCurrentPassword('')
      setNewPassword('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update password')
    }
  }

  async function handleTransfer() {
    if (!activeBand || !transferMemberId) return
    setError('')
    setSuccess('')
    try {
      await transferOwnership(activeBand.id, transferMemberId)
      setSuccess('Ownership transferred')
      setTransferMemberId('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to transfer ownership')
    }
  }

  async function handleLeave() {
    if (!activeBand) return
    setError('')
    setSuccess('')
    try {
      await leaveBand(activeBand.id)
      navigate('/bands')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to leave band')
    }
  }

  async function handleDelete() {
    if (!activeBand || confirmDelete !== activeBand.name) return
    setError('')
    setSuccess('')
    try {
      await removeBand(activeBand.id)
      navigate('/bands')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete band')
    }
  }

  const currentMember = members.find((m) => m.userId === user?.id)
  const isOwner = currentMember?.role === 'OWNER'
  const otherMembers = members.filter((m) => m.userId !== user?.id)

  return (
    <div>
      <h1 className="mb-8 text-xl text-stage-text">Settings</h1>

      <div className="mb-8 flex gap-2">
        {(['band', 'profile', 'danger'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full px-4 py-1.5 text-sm capitalize transition-colors ${
              tab === t
                ? 'bg-stage-gold text-black'
                : 'border border-stage-border text-stage-muted hover:text-stage-text'
            }`}
          >
            {t === 'band' ? 'Band' : t === 'profile' ? 'Profile' : 'Danger Zone'}
          </button>
        ))}
      </div>

      {error && (
        <p className="mb-6 text-sm text-red-400">{error}</p>
      )}
      {success && (
        <p className="mb-6 text-sm text-green-400">{success}</p>
      )}

      {tab === 'band' && activeBand && (
        <form onSubmit={handleBandSubmit} className="max-w-sm">
          <label className="mb-1 block text-sm text-stage-muted">Band name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mb-5 w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
            required
          />
          <label className="mb-1 block text-sm text-stage-muted">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="mb-8 w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold resize-none"
          />
          <button
            type="submit"
            className="rounded-full border border-stage-gold bg-stage-bg px-6 py-2 text-sm text-stage-gold transition-colors hover:bg-stage-gold hover:text-black"
          >
            Save band
          </button>
        </form>
      )}

      {tab === 'profile' && (
        <div className="max-w-sm">
          <form onSubmit={handleProfileSubmit}>
            <p className="mb-1 text-sm text-stage-muted">Email</p>
            <p className="mb-5 border-b border-stage-border px-1 pb-2 text-stage-text">
              {user?.email}
            </p>
            <label className="mb-1 block text-sm text-stage-muted">Name</label>
            <input
              type="text"
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
              className="mb-8 w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
              required
            />
            <button
              type="submit"
              className="rounded-full border border-stage-gold bg-stage-bg px-6 py-2 text-sm text-stage-gold transition-colors hover:bg-stage-gold hover:text-black"
            >
              Save profile
            </button>
          </form>

          <hr className="my-10 border-stage-border" />

          <form onSubmit={handlePasswordSubmit}>
            <h2 className="mb-4 text-base text-stage-text">Change password</h2>
            <label className="mb-1 block text-sm text-stage-muted">Current password</label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="mb-5 w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
              required
            />
            <label className="mb-1 block text-sm text-stage-muted">New password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="mb-8 w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
              required
              minLength={6}
            />
            <button
              type="submit"
              className="rounded-full border border-stage-gold bg-stage-bg px-6 py-2 text-sm text-stage-gold transition-colors hover:bg-stage-gold hover:text-black"
            >
              Update password
            </button>
          </form>
        </div>
      )}

      {tab === 'danger' && activeBand && (
        <div className="max-w-sm space-y-10">
          {isOwner && otherMembers.length > 0 && (
            <div>
              <h2 className="mb-1 text-base text-stage-text">Transfer ownership</h2>
              <p className="mb-4 text-sm text-stage-muted">
                Give ownership to another member. You will become a regular member.
              </p>
              <select
                value={transferMemberId}
                onChange={(e) => setTransferMemberId(e.target.value)}
                className="mb-4 w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
              >
                <option value="">Select a member</option>
                {otherMembers.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.user.name} ({m.user.email})
                  </option>
                ))}
              </select>
              <button
                onClick={handleTransfer}
                disabled={!transferMemberId}
                className="rounded-full border border-stage-gold bg-stage-bg px-6 py-2 text-sm text-stage-gold transition-colors hover:bg-stage-gold hover:text-black disabled:opacity-40"
              >
                Transfer ownership
              </button>
            </div>
          )}

          {!isOwner && (
            <div>
              <h2 className="mb-1 text-base text-stage-text">Leave band</h2>
              <p className="mb-4 text-sm text-stage-muted">
                Remove yourself from this band.
              </p>
              <button
                onClick={handleLeave}
                className="rounded-full border border-red-500 bg-transparent px-6 py-2 text-sm text-red-400 transition-colors hover:bg-red-500 hover:text-white"
              >
                Leave band
              </button>
            </div>
          )}

          {isOwner && (
            <div className="rounded-xl border border-red-500/30 p-5">
              <h2 className="mb-1 text-base text-red-400">Delete band</h2>
              <p className="mb-4 text-sm text-stage-muted">
                This action cannot be undone. All rehearsals, gigs, songs, and
                setlists will be permanently deleted.
              </p>
              <label className="mb-1 block text-sm text-stage-muted">
                Type <span className="text-stage-text">{activeBand.name}</span> to confirm
              </label>
              <input
                type="text"
                value={confirmDelete}
                onChange={(e) => setConfirmDelete(e.target.value)}
                placeholder={activeBand.name}
                className="mb-4 w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-red-400"
              />
              <button
                onClick={handleDelete}
                disabled={confirmDelete !== activeBand.name}
                className="rounded-full border border-red-500 bg-transparent px-6 py-2 text-sm text-red-400 transition-colors hover:bg-red-500 hover:text-white disabled:opacity-40"
              >
                Delete band permanently
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBandStore } from '../../stores/band'

export default function CreateBand() {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const create = useBandStore((s) => s.create)
  const setActive = useBandStore((s) => s.setActive)
  const navigate = useNavigate()

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    try {
      const band = await create(name, description || undefined)
      setActive(band)
      localStorage.setItem('activeBandId', band.id)
      navigate('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create band')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-stage-bg p-4">
      <div className="w-full max-w-sm">
        <button
          onClick={() => navigate('/bands')}
          className="mb-8 text-sm text-stage-muted hover:text-stage-gold"
        >
          &larr; Back
        </button>

        <form onSubmit={handleSubmit}>
          <h1 className="mb-1 text-lg text-stage-text">Create band</h1>
          <p className="mb-8 text-sm text-stage-muted">Start your music journey</p>

          {error && (
            <p className="mb-6 text-sm text-red-400">{error}</p>
          )}

          <input
            type="text"
            placeholder="Band name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mb-5 w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
            required
          />
          <input
            type="text"
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mb-10 w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
          />
          <button
            type="submit"
            className="w-full rounded-full border border-stage-gold bg-stage-bg px-4 py-3 text-sm font-medium text-stage-gold transition-colors hover:bg-stage-gold hover:text-black"
          >
            Create band
          </button>
        </form>
      </div>
    </div>
  )
}

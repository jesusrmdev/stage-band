import { useState, type FormEvent } from 'react'
import { useGigStore } from '../../stores/gig'

interface Props {
  bandId: string
  gig: {
    id: string
    title: string
    date: string
    venue: string | null
    location: string | null
    notes: string | null
  } | null
  onClose: () => void
}

export default function GigForm({ bandId, gig, onClose }: Props) {
  const [title, setTitle] = useState(gig?.title ?? '')
  const [date, setDate] = useState(
    gig
      ? new Date(gig.date).toISOString().slice(0, 16)
      : ''
  )
  const [venue, setVenue] = useState(gig?.venue ?? '')
  const [location, setLocation] = useState(gig?.location ?? '')
  const [notes, setNotes] = useState(gig?.notes ?? '')
  const [error, setError] = useState('')
  const create = useGigStore((s) => s.create)
  const update = useGigStore((s) => s.update)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    try {
      if (gig) {
        await update(bandId, gig.id, {
          title,
          date,
          venue: venue || undefined,
          location: location || undefined,
          notes: notes || undefined,
        })
      } else {
        await create(bandId, {
          title,
          date,
          venue: venue || undefined,
          location: location || undefined,
          notes: notes || undefined,
        })
      }
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-xl border border-stage-border bg-stage-surface p-6">
        <h2 className="mb-6 text-lg text-stage-text">
          {gig ? 'Edit gig' : 'New gig'}
        </h2>

        {error && <p className="mb-4 text-sm text-red-400">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
            required
          />
          <input
            type="datetime-local"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold [color-scheme:dark]"
            required
          />
          <input
            type="text"
            placeholder="Venue"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            className="w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
          />
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
          />
          <textarea
            placeholder="Notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold resize-none"
          />
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 rounded-full border border-stage-gold bg-stage-bg px-4 py-2.5 text-sm text-stage-gold transition-colors hover:bg-stage-gold hover:text-black"
            >
              {gig ? 'Save' : 'Create'}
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

import { useEffect, useState } from 'react'
import { useBandStore } from '../../stores/band'
import { useRehearsalStore } from '../../stores/rehearsal'
import RehearsalForm from './RehearsalForm'

type Filter = 'upcoming' | 'past'

export default function RehearsalList() {
  const activeBand = useBandStore((s) => s.activeBand)
  const rehearsals = useRehearsalStore((s) => s.rehearsals)
  const loading = useRehearsalStore((s) => s.loading)
  const list = useRehearsalStore((s) => s.list)
  const remove = useRehearsalStore((s) => s.remove)

  const [filter, setFilter] = useState<Filter>('upcoming')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  useEffect(() => {
    if (activeBand) list(activeBand.id, filter)
  }, [activeBand, filter, list])

  if (!activeBand) return null

  const editingRehearsal = editingId
    ? rehearsals.find((r) => r.id === editingId) ?? null
    : null

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-xl text-stage-text">Rehearsals</h1>
        <button
          onClick={() => setShowForm(true)}
          className="rounded-full border border-stage-gold bg-stage-bg px-4 py-2 text-sm text-stage-gold transition-colors hover:bg-stage-gold hover:text-black"
        >
          + Add
        </button>
      </div>

      <div className="mb-6 flex gap-2">
        <button
          onClick={() => setFilter('upcoming')}
          className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
            filter === 'upcoming'
              ? 'bg-stage-gold text-black'
              : 'border border-stage-border text-stage-muted hover:text-stage-text'
          }`}
        >
          Upcoming
        </button>
        <button
          onClick={() => setFilter('past')}
          className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
            filter === 'past'
              ? 'bg-stage-gold text-black'
              : 'border border-stage-border text-stage-muted hover:text-stage-text'
          }`}
        >
          Past
        </button>
      </div>

      {loading ? (
        <p className="text-stage-muted text-sm">Loading...</p>
      ) : rehearsals.length === 0 ? (
        <p className="text-stage-muted text-sm">No rehearsals found</p>
      ) : (
        <div className="space-y-3">
          {rehearsals.map((rehearsal) => (
            <div
              key={rehearsal.id}
              className="flex items-center justify-between rounded-xl border border-stage-border bg-stage-surface px-5 py-4"
            >
              <div
                className="flex-1 cursor-pointer"
                onClick={() => {
                  setEditingId(rehearsal.id)
                  setShowForm(true)
                }}
              >
                <p className="text-stage-text font-medium">
                  {rehearsal.title || 'Untitled'}
                </p>
                <p className="mt-1 text-sm text-stage-muted">
                  {new Date(rehearsal.date).toLocaleDateString('en-GB', {
                    weekday: 'short',
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                  {rehearsal.location ? ` · ${rehearsal.location}` : ''}
                </p>
              </div>
              <button
                onClick={() => remove(activeBand.id, rehearsal.id)}
                className="ml-4 text-sm text-stage-muted transition-colors hover:text-red-400"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <RehearsalForm
          bandId={activeBand.id}
          rehearsal={editingRehearsal}
          onClose={() => {
            setShowForm(false)
            setEditingId(null)
          }}
        />
      )}
    </div>
  )
}

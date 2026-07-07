import { useEffect, useState, useRef } from 'react'
import { useBandStore } from '../../stores/band'
import { useSongStore } from '../../stores/song'
import SongForm from './SongForm'

export default function SongList() {
  const activeBand = useBandStore((s) => s.activeBand)
  const songs = useSongStore((s) => s.songs)
  const loading = useSongStore((s) => s.loading)
  const list = useSongStore((s) => s.list)
  const remove = useSongStore((s) => s.remove)

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    if (activeBand) list(activeBand.id)
  }, [activeBand, list])

  function handleSearch(value: string) {
    setSearch(value)
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      if (activeBand) list(activeBand.id, value || undefined)
    }, 300)
  }

  if (!activeBand) return null

  const editingSong = editingId
    ? songs.find((s) => s.id === editingId) ?? null
    : null

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-xl text-stage-text">Songs</h1>
        <button
          onClick={() => setShowForm(true)}
          className="rounded-full border border-stage-gold bg-stage-bg px-4 py-2 text-sm text-stage-gold transition-colors hover:bg-stage-gold hover:text-black"
        >
          + Add
        </button>
      </div>

      <input
        type="text"
        placeholder="Search songs..."
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
        className="mb-6 w-full rounded-xl border border-stage-border bg-stage-surface px-4 py-2.5 text-sm text-stage-text outline-none transition-colors placeholder:text-stage-muted focus:border-stage-gold"
      />

      {loading ? (
        <p className="text-stage-muted text-sm">Loading...</p>
      ) : songs.length === 0 ? (
        <p className="text-stage-muted text-sm">No songs found</p>
      ) : (
        <div className="space-y-3">
          {songs.map((song) => (
            <div
              key={song.id}
              className="flex items-center justify-between rounded-xl border border-stage-border bg-stage-surface px-5 py-4"
            >
              <div
                className="flex-1 cursor-pointer"
                onClick={() => {
                  setEditingId(song.id)
                  setShowForm(true)
                }}
              >
                <p className="text-stage-text font-medium">{song.title}</p>
                <p className="mt-1 text-sm text-stage-muted">
                  {song.artist ?? 'Unknown artist'}
                  {song.key ? ` · Key: ${song.key}` : ''}
                  {song.duration
                    ? ` · ${Math.floor(song.duration / 60)}:${String(song.duration % 60).padStart(2, '0')}`
                    : ''}
                </p>
              </div>
              <button
                onClick={() => remove(activeBand.id, song.id)}
                className="ml-4 text-sm text-stage-muted transition-colors hover:text-red-400"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <SongForm
          bandId={activeBand.id}
          song={editingSong}
          onClose={() => {
            setShowForm(false)
            setEditingId(null)
          }}
        />
      )}
    </div>
  )
}

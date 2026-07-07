import { useState } from 'react'
import { useSetlistStore } from '../../stores/setlist'

interface Props {
  bandId: string
  gigId: string
  songs: { id: string; title: string; artist: string | null }[]
  onClose: () => void
}

export default function AddSongModal({ bandId, gigId, songs, onClose }: Props) {
  const [search, setSearch] = useState('')
  const addSong = useSetlistStore((s) => s.addSong)
  const [error, setError] = useState('')

  const filtered = songs.filter(
    (s) =>
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      (s.artist && s.artist.toLowerCase().includes(search.toLowerCase()))
  )

  async function handleAdd(songId: string) {
    setError('')
    try {
      await addSong(bandId, gigId, songId)
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add song')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-xl border border-stage-border bg-stage-surface p-6">
        <h2 className="mb-6 text-lg text-stage-text">Add song to setlist</h2>

        {error && <p className="mb-4 text-sm text-red-400">{error}</p>}

        <input
          type="text"
          placeholder="Search songs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-4 w-full rounded-xl border border-stage-border bg-stage-bg px-4 py-2.5 text-sm text-stage-text outline-none placeholder:text-stage-muted focus:border-stage-gold"
          autoFocus
        />

        <div className="max-h-64 space-y-2 overflow-y-auto">
          {filtered.length === 0 ? (
            <p className="text-sm text-stage-muted">No songs available</p>
          ) : (
            filtered.map((song) => (
              <button
                key={song.id}
                onClick={() => handleAdd(song.id)}
                className="w-full rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-stage-border"
              >
                <p className="text-sm text-stage-text">{song.title}</p>
                {song.artist && (
                  <p className="text-xs text-stage-muted">{song.artist}</p>
                )}
              </button>
            ))
          )}
        </div>

        <button
          onClick={onClose}
          className="mt-4 w-full rounded-full border border-stage-border bg-stage-bg px-4 py-2.5 text-sm text-stage-muted transition-colors hover:text-stage-text"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}

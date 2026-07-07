import { useEffect, useState } from 'react'
import { useBandStore } from '../../stores/band'
import { useGigStore } from '../../stores/gig'
import { useSetlistStore } from '../../stores/setlist'
import { useSongStore } from '../../stores/song'
import AddSongModal from './AddSongModal'

export default function GigSetlist() {
  const activeBand = useBandStore((s) => s.activeBand)
  const gigs = useGigStore((s) => s.gigs)
  const listGigs = useGigStore((s) => s.list)
  const entries = useSetlistStore((s) => s.entries)
  const setlistLoading = useSetlistStore((s) => s.loading)
  const listSetlist = useSetlistStore((s) => s.list)
  const removeSong = useSetlistStore((s) => s.removeSong)
  const songs = useSongStore((s) => s.songs)
  const listSongs = useSongStore((s) => s.list)

  const [selectedGigId, setSelectedGigId] = useState<string | null>(null)
  const [showAddSong, setShowAddSong] = useState(false)

  useEffect(() => {
    if (activeBand) {
      listGigs(activeBand.id, 'upcoming')
      listSongs(activeBand.id)
    }
  }, [activeBand, listGigs, listSongs])

  useEffect(() => {
    if (activeBand && selectedGigId) {
      listSetlist(activeBand.id, selectedGigId)
    }
  }, [activeBand, selectedGigId, listSetlist])

  if (!activeBand) return null

  const selectedGig = gigs.find((g) => g.id === selectedGigId)

  return (
    <div>
      <h1 className="mb-8 text-xl text-stage-text">Setlists</h1>

      <div className="mb-8">
        <label className="mb-2 block text-sm text-stage-muted">Select gig</label>
        <select
          value={selectedGigId ?? ''}
          onChange={(e) => setSelectedGigId(e.target.value || null)}
          className="w-full max-w-xs border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
        >
          <option value="" className="bg-stage-surface">Select a gig...</option>
          {gigs.map((gig) => (
            <option key={gig.id} value={gig.id} className="bg-stage-surface">
              {gig.title} — {new Date(gig.date).toLocaleDateString('en-GB')}
            </option>
          ))}
        </select>
      </div>

      {selectedGig && (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-medium text-stage-muted">
              Setlist · {entries.length} song{entries.length !== 1 ? 's' : ''}
            </h2>
            <button
              onClick={() => setShowAddSong(true)}
              className="rounded-full border border-stage-gold bg-stage-bg px-3 py-1 text-xs text-stage-gold transition-colors hover:bg-stage-gold hover:text-black"
            >
              + Add song
            </button>
          </div>

          {setlistLoading ? (
            <p className="text-stage-muted text-sm">Loading...</p>
          ) : entries.length === 0 ? (
            <p className="text-stage-muted text-sm">No songs in setlist</p>
          ) : (
            <div className="space-y-2">
              {entries.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between rounded-xl border border-stage-border bg-stage-surface px-5 py-3"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-6 text-sm text-stage-muted">
                      {entry.position}.
                    </span>
                    <div>
                      <p className="text-stage-text font-medium">
                        {entry.song.title}
                      </p>
                      <p className="text-sm text-stage-muted">
                        {entry.song.artist ?? 'Unknown artist'}
                        {entry.song.key ? ` · Key: ${entry.song.key}` : ''}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeSong(activeBand.id, entry.id)}
                    className="text-sm text-stage-muted transition-colors hover:text-red-400"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showAddSong && selectedGigId && (
        <AddSongModal
          bandId={activeBand.id}
          gigId={selectedGigId}
          songs={songs.filter(
            (s) => !entries.some((e) => e.songId === s.id)
          )}
          onClose={() => setShowAddSong(false)}
        />
      )}
    </div>
  )
}

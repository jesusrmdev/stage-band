import { useState, type FormEvent } from 'react'
import { useSongStore } from '../../stores/song'

interface Props {
  bandId: string
  song: {
    id: string
    title: string
    artist: string | null
    key: string | null
    duration: number | null
    youtubeUrl: string | null
    spotifyUrl: string | null
    linkUltimateGuitar: string | null
    linkSongsterr: string | null
    notes: string | null
  } | null
  onClose: () => void
}

const KEYS = ['', 'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

export default function SongForm({ bandId, song, onClose }: Props) {
  const [title, setTitle] = useState(song?.title ?? '')
  const [artist, setArtist] = useState(song?.artist ?? '')
  const [key, setKey] = useState(song?.key ?? '')
  const [durationMin, setDurationMin] = useState(
    song?.duration ? Math.floor(song.duration / 60).toString() : ''
  )
  const [durationSec, setDurationSec] = useState(
    song?.duration ? String(song.duration % 60).padStart(2, '0') : ''
  )
  const [youtubeUrl, setYoutubeUrl] = useState(song?.youtubeUrl ?? '')
  const [spotifyUrl, setSpotifyUrl] = useState(song?.spotifyUrl ?? '')
  const [linkUltimateGuitar, setLinkUltimateGuitar] = useState(song?.linkUltimateGuitar ?? '')
  const [linkSongsterr, setLinkSongsterr] = useState(song?.linkSongsterr ?? '')
  const [notes, setNotes] = useState(song?.notes ?? '')
  const [error, setError] = useState('')
  const create = useSongStore((s) => s.create)
  const update = useSongStore((s) => s.update)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    const duration =
      durationMin || durationSec
        ? parseInt(durationMin || '0') * 60 + parseInt(durationSec || '0')
        : undefined
    try {
      if (song) {
        await update(bandId, song.id, {
          title,
          artist: artist || undefined,
          key: key || undefined,
          duration,
          youtubeUrl: youtubeUrl || undefined,
          spotifyUrl: spotifyUrl || undefined,
          linkUltimateGuitar: linkUltimateGuitar || undefined,
          linkSongsterr: linkSongsterr || undefined,
          notes: notes || undefined,
        })
      } else {
        await create(bandId, {
          title,
          artist: artist || undefined,
          key: key || undefined,
          duration,
          youtubeUrl: youtubeUrl || undefined,
          spotifyUrl: spotifyUrl || undefined,
          linkUltimateGuitar: linkUltimateGuitar || undefined,
          linkSongsterr: linkSongsterr || undefined,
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
          {song ? 'Edit song' : 'New song'}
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
            type="text"
            placeholder="Artist"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            className="w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
          />
          <div className="flex gap-4">
            <select
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="flex-1 border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
            >
              {KEYS.map((k) => (
                <option key={k} value={k} className="bg-stage-surface">
                  {k || 'Key'}
                </option>
              ))}
            </select>
            <div className="flex items-end gap-2">
              <input
                type="number"
                min={0}
                max={59}
                placeholder="Min"
                value={durationMin}
                onChange={(e) => setDurationMin(e.target.value)}
                className="w-16 border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
              />
              <span className="pb-2 text-stage-muted">:</span>
              <input
                type="number"
                min={0}
                max={59}
                placeholder="Sec"
                value={durationSec}
                onChange={(e) => setDurationSec(e.target.value)}
                className="w-16 border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
              />
            </div>
          </div>
          <input
            type="url"
            placeholder="YouTube URL"
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            className="w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
          />
          <input
            type="url"
            placeholder="Spotify URL"
            value={spotifyUrl}
            onChange={(e) => setSpotifyUrl(e.target.value)}
            className="w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
          />
          <input
            type="url"
            placeholder="Ultimate Guitar URL"
            value={linkUltimateGuitar}
            onChange={(e) => setLinkUltimateGuitar(e.target.value)}
            className="w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
          />
          <input
            type="url"
            placeholder="Songsterr URL"
            value={linkSongsterr}
            onChange={(e) => setLinkSongsterr(e.target.value)}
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
              {song ? 'Save' : 'Create'}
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

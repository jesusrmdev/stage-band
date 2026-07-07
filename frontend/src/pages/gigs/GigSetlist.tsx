import { useEffect, useState } from 'react'
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import type { DragEndEvent } from '@dnd-kit/core'
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable, arrayMove } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useBandStore } from '../../stores/band'
import { useGigStore } from '../../stores/gig'
import { useSetlistStore } from '../../stores/setlist'
import { useSongStore } from '../../stores/song'
import AddSongModal from './AddSongModal'

function SortableItem({ entry }: { entry: any }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: entry.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center justify-between rounded-xl border border-stage-border bg-stage-surface px-5 py-3"
    >
      <div className="flex items-center gap-4" {...attributes} {...listeners}>
        <svg
          className="h-4 w-4 cursor-grab text-stage-muted"
          viewBox="0 0 16 16"
          fill="none"
        >
          <circle cx="5" cy="4" r="1.5" fill="currentColor" />
          <circle cx="11" cy="4" r="1.5" fill="currentColor" />
          <circle cx="5" cy="8" r="1.5" fill="currentColor" />
          <circle cx="11" cy="8" r="1.5" fill="currentColor" />
          <circle cx="5" cy="12" r="1.5" fill="currentColor" />
          <circle cx="11" cy="12" r="1.5" fill="currentColor" />
        </svg>
        <span className="w-4 text-sm text-stage-muted">{entry.position}.</span>
        <div>
          <p className="text-stage-text font-medium">{entry.song.title}</p>
          <p className="text-sm text-stage-muted">
            {entry.song.artist ?? 'Unknown artist'}
            {entry.song.key ? ` · Key: ${entry.song.key}` : ''}
          </p>
        </div>
      </div>
      <RemoveButton entry={entry} />
    </div>
  )
}

function RemoveButton({ entry }: { entry: any }) {
  const activeBand = useBandStore((s) => s.activeBand)
  const removeSong = useSetlistStore((s) => s.removeSong)
  return (
    <button
      onClick={() => removeSong(activeBand!.id, entry.id)}
      className="text-sm text-stage-muted transition-colors hover:text-red-400"
    >
      Remove
    </button>
  )
}

export default function GigSetlist() {
  const activeBand = useBandStore((s) => s.activeBand)
  const gigs = useGigStore((s) => s.gigs)
  const listGigs = useGigStore((s) => s.list)
  const entries = useSetlistStore((s) => s.entries)
  const setlistLoading = useSetlistStore((s) => s.loading)
  const listSetlist = useSetlistStore((s) => s.list)
  const reorder = useSetlistStore((s) => s.reorder)
  const songs = useSongStore((s) => s.songs)
  const listSongs = useSongStore((s) => s.list)

  const [selectedGigId, setSelectedGigId] = useState<string | null>(null)
  const [showAddSong, setShowAddSong] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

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

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIndex = entries.findIndex((e) => e.id === active.id)
    const newIndex = entries.findIndex((e) => e.id === over.id)
    if (oldIndex === -1 || newIndex === -1) return

    const reordered = arrayMove(entries, oldIndex, newIndex)
    const withPositions = reordered.map((e, i) => ({ ...e, position: i + 1 }))

    const movedEntry = withPositions[newIndex]
    reorder(activeBand!.id, withPositions, movedEntry.id, movedEntry.position)
  }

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
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={entries.map((e) => e.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-2">
                  {entries.map((entry) => (
                    <SortableItem key={entry.id} entry={entry} />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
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

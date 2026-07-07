import { create } from 'zustand'
import * as setlistService from '../services/setlist'

interface SetlistEntry {
  id: string
  gigId: string
  songId: string
  position: number
  song: {
    id: string
    title: string
    artist: string | null
    key: string | null
    duration: number | null
  }
}

interface SetlistState {
  entries: SetlistEntry[]
  loading: boolean
  list: (bandId: string, gigId: string) => Promise<void>
  addSong: (bandId: string, gigId: string, songId: string) => Promise<void>
  removeSong: (bandId: string, entryId: string) => Promise<void>
  reorder: (bandId: string, entries: SetlistEntry[], entryId: string, position: number) => Promise<void>
}

export const useSetlistStore = create<SetlistState>((set) => ({
  entries: [],
  loading: false,

  list: async (bandId, gigId) => {
    set({ loading: true })
    const entries = await setlistService.listSetlists(bandId, gigId)
    set({ entries, loading: false })
  },

  addSong: async (bandId, gigId, songId) => {
    const entry = await setlistService.addSongToSetlist(bandId, gigId, songId)
    set((s) => ({ entries: [...s.entries, entry] }))
  },

  removeSong: async (bandId, entryId) => {
    await setlistService.removeSongFromSetlist(bandId, entryId)
    set((s) => ({
      entries: s.entries.filter((e) => e.id !== entryId),
    }))
  },

  reorder: async (bandId, entries, entryId, position) => {
    set({ entries })
    const serverEntries = await setlistService.reorderSetlist(bandId, entryId, position)
    set({ entries: serverEntries })
  },
}))

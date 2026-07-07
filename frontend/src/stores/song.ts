import { create } from 'zustand'
import * as songService from '../services/song'

interface Song {
  id: string
  bandId: string
  title: string
  artist: string | null
  key: string | null
  duration: number | null
  youtubeUrl: string | null
  spotifyUrl: string | null
  linkUltimateGuitar: string | null
  linkSongsterr: string | null
  notes: string | null
  createdAt: string
  updatedAt: string
}

interface SongState {
  songs: Song[]
  loading: boolean
  list: (bandId: string, search?: string) => Promise<void>
  create: (bandId: string, data: { title: string; artist?: string; key?: string; duration?: number; youtubeUrl?: string; spotifyUrl?: string; linkUltimateGuitar?: string; linkSongsterr?: string; notes?: string }) => Promise<Song>
  update: (bandId: string, id: string, data: { title?: string; artist?: string; key?: string; duration?: number; youtubeUrl?: string; spotifyUrl?: string; linkUltimateGuitar?: string; linkSongsterr?: string; notes?: string }) => Promise<Song>
  remove: (bandId: string, id: string) => Promise<void>
}

export const useSongStore = create<SongState>((set) => ({
  songs: [],
  loading: false,

  list: async (bandId, search) => {
    set({ loading: true })
    const songs = await songService.listSongs(bandId, search)
    set({ songs, loading: false })
  },

  create: async (bandId, data) => {
    const song = await songService.createSong(bandId, data)
    set((s) => ({ songs: [...s.songs, song] }))
    return song
  },

  update: async (bandId, id, data) => {
    const song = await songService.updateSong(bandId, id, data)
    set((s) => ({
      songs: s.songs.map((so) => (so.id === id ? song : so)),
    }))
    return song
  },

  remove: async (bandId, id) => {
    await songService.deleteSong(bandId, id)
    set((s) => ({
      songs: s.songs.filter((so) => so.id !== id),
    }))
  },
}))

import { create } from 'zustand'
import * as gigService from '../services/gig'

interface Gig {
  id: string
  bandId: string
  title: string
  date: string
  venue: string | null
  location: string | null
  notes: string | null
  createdAt: string
  updatedAt: string
}

interface GigState {
  gigs: Gig[]
  upcoming: Gig[]
  loading: boolean
  list: (bandId: string, filter?: 'upcoming' | 'past') => Promise<void>
  create: (bandId: string, data: { title: string; date: string; venue?: string; location?: string; notes?: string }) => Promise<Gig>
  update: (bandId: string, id: string, data: { title?: string; date?: string; venue?: string; location?: string; notes?: string }) => Promise<Gig>
  remove: (bandId: string, id: string) => Promise<void>
}

export const useGigStore = create<GigState>((set) => ({
  gigs: [],
  upcoming: [],
  loading: false,

  list: async (bandId, filter) => {
    set({ loading: true })
    const gigs = await gigService.listGigs(bandId, filter)
    if (filter === 'upcoming') {
      set({ upcoming: gigs, loading: false })
    } else {
      set({ gigs, loading: false })
    }
  },

  create: async (bandId, data) => {
    const gig = await gigService.createGig(bandId, data)
    set((s) => ({ gigs: [...s.gigs, gig] }))
    return gig
  },

  update: async (bandId, id, data) => {
    const gig = await gigService.updateGig(bandId, id, data)
    set((s) => ({
      gigs: s.gigs.map((g) => (g.id === id ? gig : g)),
    }))
    return gig
  },

  remove: async (bandId, id) => {
    await gigService.deleteGig(bandId, id)
    set((s) => ({
      gigs: s.gigs.filter((g) => g.id !== id),
    }))
  },
}))

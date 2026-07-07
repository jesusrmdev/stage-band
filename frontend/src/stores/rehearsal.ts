import { create } from 'zustand'
import * as rehearsalService from '../services/rehearsal'

interface Rehearsal {
  id: string
  bandId: string
  title: string | null
  date: string
  location: string | null
  notes: string | null
  createdAt: string
  updatedAt: string
}

interface RehearsalState {
  rehearsals: Rehearsal[]
  upcoming: Rehearsal[]
  loading: boolean
  list: (bandId: string, filter?: 'upcoming' | 'past') => Promise<void>
  create: (bandId: string, data: { title?: string; date: string; location?: string; notes?: string }) => Promise<Rehearsal>
  update: (bandId: string, id: string, data: { title?: string; date?: string; location?: string; notes?: string }) => Promise<Rehearsal>
  remove: (bandId: string, id: string) => Promise<void>
}

export const useRehearsalStore = create<RehearsalState>((set) => ({
  rehearsals: [],
  upcoming: [],
  loading: false,

  list: async (bandId, filter) => {
    set({ loading: true })
    const rehearsals = await rehearsalService.listRehearsals(bandId, filter)
    if (filter === 'upcoming') {
      set({ upcoming: rehearsals, loading: false })
    } else {
      set({ rehearsals, loading: false })
    }
  },

  create: async (bandId, data) => {
    const rehearsal = await rehearsalService.createRehearsal(bandId, data)
    set((s) => ({ rehearsals: [...s.rehearsals, rehearsal] }))
    return rehearsal
  },

  update: async (bandId, id, data) => {
    const rehearsal = await rehearsalService.updateRehearsal(bandId, id, data)
    set((s) => ({
      rehearsals: s.rehearsals.map((r) => (r.id === id ? rehearsal : r)),
    }))
    return rehearsal
  },

  remove: async (bandId, id) => {
    await rehearsalService.deleteRehearsal(bandId, id)
    set((s) => ({
      rehearsals: s.rehearsals.filter((r) => r.id !== id),
    }))
  },
}))

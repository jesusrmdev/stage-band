import { create } from 'zustand'
import * as bandService from '../services/band'

interface Band {
  id: string
  name: string
  slug: string
  description: string | null
  image: string | null
  _count: { members: number }
}

interface BandState {
  bands: Band[]
  activeBand: Band | null
  loading: boolean
  list: () => Promise<void>
  create: (name: string, description?: string) => Promise<Band>
  setActive: (band: Band) => void
  update: (id: string, data: { name?: string; description?: string | null; image?: string | null }) => Promise<void>
  removeBand: (id: string) => Promise<void>
  transferOwnership: (bandId: string, memberId: string) => Promise<void>
  leaveBand: (bandId: string) => Promise<void>
}

export const useBandStore = create<BandState>((set) => ({
  bands: [],
  activeBand: null,
  loading: false,

  list: async () => {
    set({ loading: true })
    const bands = await bandService.listBands()
    set({ bands, loading: false })
  },

  create: async (name, description) => {
    const band = await bandService.createBand(name, description)
    set((s) => ({ bands: [...s.bands, band] }))
    return band
  },

  setActive: (band) => set({ activeBand: band }),

  update: async (id, data) => {
    const band = await bandService.updateBand(id, data)
    set((s) => ({
      bands: s.bands.map((b) => (b.id === id ? { ...b, ...band } : b)),
      activeBand: s.activeBand?.id === id ? { ...s.activeBand, ...band } : s.activeBand,
    }))
  },

  removeBand: async (id) => {
    await bandService.deleteBand(id)
    set((s) => ({
      bands: s.bands.filter((b) => b.id !== id),
      activeBand: s.activeBand?.id === id ? null : s.activeBand,
    }))
  },

  transferOwnership: async (bandId, memberId) => {
    await bandService.transferOwnership(bandId, memberId)
  },

  leaveBand: async (bandId) => {
    await bandService.leaveBand(bandId)
    set((s) => ({
      bands: s.bands.filter((b) => b.id !== bandId),
      activeBand: s.activeBand?.id === bandId ? null : s.activeBand,
    }))
  },
}))

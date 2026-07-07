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
}))

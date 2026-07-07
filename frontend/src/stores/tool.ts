import { create } from 'zustand'
import * as toolService from '../services/tool'

interface Tool {
  id: string
  bandId: string
  name: string
  url: string | null
  icon: string | null
  category: string | null
  position: number | null
}

interface ToolState {
  tools: Tool[]
  loading: boolean
  list: (bandId: string) => Promise<void>
  create: (bandId: string, data: { name: string; url?: string; icon?: string; category?: string }) => Promise<Tool>
  update: (bandId: string, id: string, data: { name?: string; url?: string; icon?: string; category?: string }) => Promise<Tool>
  remove: (bandId: string, id: string) => Promise<void>
}

export const useToolStore = create<ToolState>((set) => ({
  tools: [],
  loading: false,

  list: async (bandId) => {
    set({ loading: true })
    const tools = await toolService.listTools(bandId)
    set({ tools, loading: false })
  },

  create: async (bandId, data) => {
    const tool = await toolService.createTool(bandId, data)
    set((s) => ({ tools: [...s.tools, tool] }))
    return tool
  },

  update: async (bandId, id, data) => {
    const tool = await toolService.updateTool(bandId, id, data)
    set((s) => ({
      tools: s.tools.map((t) => (t.id === id ? tool : t)),
    }))
    return tool
  },

  remove: async (bandId, id) => {
    await toolService.deleteTool(bandId, id)
    set((s) => ({
      tools: s.tools.filter((t) => t.id !== id),
    }))
  },
}))

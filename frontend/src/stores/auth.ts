import { create } from 'zustand'
import * as authService from '../services/auth'

interface User {
  id: string
  email: string
  name: string
  avatar?: string | null
}

interface AuthState {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
  init: () => Promise<void>
  updateProfile: (name: string) => Promise<void>
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,

  login: async (email, password) => {
    const { user, token } = await authService.login(email, password)
    localStorage.setItem('token', token)
    set({ user })
  },

  register: async (email, password, name) => {
    const { user, token } = await authService.register(email, password, name)
    localStorage.setItem('token', token)
    set({ user })
  },

  logout: () => {
    localStorage.removeItem('token')
    set({ user: null })
  },

  init: async () => {
    const token = localStorage.getItem('token')
    if (!token) {
      set({ loading: false })
      return
    }
    try {
      const user = await authService.getMe()
      set({ user, loading: false })
    } catch {
      localStorage.removeItem('token')
      set({ loading: false })
    }
  },

  updateProfile: async (name) => {
    const user = await authService.updateProfile(name)
    set({ user })
  },

  changePassword: async (currentPassword, newPassword) => {
    await authService.changePassword(currentPassword, newPassword)
  },
}))

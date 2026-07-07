import { create } from 'zustand'
import * as memberService from '../services/member'

interface Member {
  id: string
  userId: string
  bandId: string
  role: string
  instrument: string | null
  user: {
    id: string
    name: string
    email: string
    avatar: string | null
  }
}

interface Invitation {
  id: string
  bandId: string
  email: string
  token: string
  status: string
  band: { id: string; name: string }
  invitedBy: { name: string }
}

interface MemberState {
  members: Member[]
  pendingInvitations: Invitation[]
  loading: boolean
  list: (bandId: string) => Promise<void>
  invite: (bandId: string, email: string) => Promise<void>
  remove: (bandId: string, memberId: string) => Promise<void>
  loadInvitations: () => Promise<void>
  accept: (token: string) => Promise<void>
  reject: (token: string) => Promise<void>
}

export const useMemberStore = create<MemberState>((set) => ({
  members: [],
  pendingInvitations: [],
  loading: false,

  list: async (bandId) => {
    set({ loading: true })
    const members = await memberService.listMembers(bandId)
    set({ members, loading: false })
  },

  invite: async (bandId, email) => {
    await memberService.inviteMember(bandId, email)
  },

  remove: async (bandId, memberId) => {
    await memberService.removeMember(bandId, memberId)
    set((s) => ({
      members: s.members.filter((m) => m.id !== memberId),
    }))
  },

  loadInvitations: async () => {
    const pendingInvitations = await memberService.listPendingInvitations()
    set({ pendingInvitations })
  },

  accept: async (token) => {
    await memberService.acceptInvitation(token)
    set((s) => ({
      pendingInvitations: s.pendingInvitations.filter((i) => i.token !== token),
    }))
  },

  reject: async (token) => {
    await memberService.rejectInvitation(token)
    set((s) => ({
      pendingInvitations: s.pendingInvitations.filter((i) => i.token !== token),
    }))
  },
}))

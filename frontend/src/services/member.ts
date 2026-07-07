const API = 'http://localhost:3001/api'

async function request(path: string, options?: RequestInit) {
  const token = localStorage.getItem('token')
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${API}${path}`, { ...options, headers })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }))
    throw new Error(err.error)
  }
  return res.json()
}

export interface Member {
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

export interface Invitation {
  id: string
  bandId: string
  email: string
  token: string
  status: string
  band: { id: string; name: string }
  invitedBy: { name: string }
}

export async function listMembers(bandId: string): Promise<Member[]> {
  return request(`/bands/${bandId}/members`)
}

export async function inviteMember(bandId: string, email: string) {
  return request(`/bands/${bandId}/members/invite`, {
    method: 'POST',
    body: JSON.stringify({ email }),
  })
}

export async function removeMember(bandId: string, memberId: string) {
  const token = localStorage.getItem('token')
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${API}/bands/${bandId}/members/${memberId}`, {
    method: 'DELETE',
    headers,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }))
    throw new Error(err.error)
  }
}

export async function listPendingInvitations(): Promise<Invitation[]> {
  return request('/invitations/pending')
}

export async function acceptInvitation(token: string) {
  return request(`/invitations/${token}/accept`, { method: 'POST' })
}

export async function rejectInvitation(token: string) {
  return request(`/invitations/${token}/reject`, { method: 'POST' })
}

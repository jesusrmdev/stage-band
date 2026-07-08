import { API } from './config'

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

export interface Band {
  id: string
  name: string
  slug: string
  description: string | null
  image: string | null
  _count: { members: number }
}

export async function createBand(name: string, description?: string) {
  return request('/bands', {
    method: 'POST',
    body: JSON.stringify({ name, description }),
  })
}

export async function listBands(): Promise<Band[]> {
  return request('/bands')
}

export async function getBand(id: string): Promise<Band> {
  return request(`/bands/${id}`)
}

export async function updateBand(
  id: string,
  data: { name?: string; description?: string | null; image?: string | null }
) {
  return request(`/bands/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export async function deleteBand(id: string) {
  const token = localStorage.getItem('token')
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${API}/bands/${id}`, { method: 'DELETE', headers })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }))
    throw new Error(err.error)
  }
}

export async function transferOwnership(bandId: string, memberId: string) {
  return request(`/bands/${bandId}/transfer`, {
    method: 'POST',
    body: JSON.stringify({ memberId }),
  })
}

export async function leaveBand(bandId: string) {
  const token = localStorage.getItem('token')
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${API}/bands/${bandId}/leave`, {
    method: 'POST',
    headers,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }))
    throw new Error(err.error)
  }
}

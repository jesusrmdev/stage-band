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

export interface Rehearsal {
  id: string
  bandId: string
  title: string | null
  date: string
  location: string | null
  notes: string | null
  createdAt: string
  updatedAt: string
}

export async function createRehearsal(
  bandId: string,
  data: { title?: string; date: string; location?: string; notes?: string }
): Promise<Rehearsal> {
  return request(`/bands/${bandId}/rehearsals`, {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function listRehearsals(
  bandId: string,
  filter?: 'upcoming' | 'past'
): Promise<Rehearsal[]> {
  const qs = filter ? `?filter=${filter}` : ''
  return request(`/bands/${bandId}/rehearsals${qs}`)
}

export async function getRehearsal(
  bandId: string,
  id: string
): Promise<Rehearsal> {
  return request(`/bands/${bandId}/rehearsals/${id}`)
}

export async function updateRehearsal(
  bandId: string,
  id: string,
  data: { title?: string; date?: string; location?: string; notes?: string }
): Promise<Rehearsal> {
  return request(`/bands/${bandId}/rehearsals/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export async function deleteRehearsal(bandId: string, id: string) {
  const token = localStorage.getItem('token')
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${API}/bands/${bandId}/rehearsals/${id}`, {
    method: 'DELETE',
    headers,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }))
    throw new Error(err.error)
  }
}

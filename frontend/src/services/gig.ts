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

export interface Gig {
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

export async function createGig(
  bandId: string,
  data: { title: string; date: string; venue?: string; location?: string; notes?: string }
): Promise<Gig> {
  return request(`/bands/${bandId}/gigs`, {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function listGigs(
  bandId: string,
  filter?: 'upcoming' | 'past'
): Promise<Gig[]> {
  const qs = filter ? `?filter=${filter}` : ''
  return request(`/bands/${bandId}/gigs${qs}`)
}

export async function getGig(bandId: string, id: string): Promise<Gig> {
  return request(`/bands/${bandId}/gigs/${id}`)
}

export async function updateGig(
  bandId: string,
  id: string,
  data: { title?: string; date?: string; venue?: string; location?: string; notes?: string }
): Promise<Gig> {
  return request(`/bands/${bandId}/gigs/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export async function deleteGig(bandId: string, id: string) {
  const token = localStorage.getItem('token')
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${API}/bands/${bandId}/gigs/${id}`, {
    method: 'DELETE',
    headers,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }))
    throw new Error(err.error)
  }
}

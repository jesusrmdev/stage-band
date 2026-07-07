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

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

export interface Tool {
  id: string
  bandId: string
  name: string
  url: string | null
  icon: string | null
  category: string | null
  position: number | null
}

export async function listTools(bandId: string): Promise<Tool[]> {
  return request(`/bands/${bandId}/tools`)
}

export async function createTool(
  bandId: string,
  data: { name: string; url?: string; icon?: string; category?: string }
): Promise<Tool> {
  return request(`/bands/${bandId}/tools`, {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function updateTool(
  bandId: string,
  id: string,
  data: { name?: string; url?: string; icon?: string; category?: string }
): Promise<Tool> {
  return request(`/bands/${bandId}/tools/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export async function deleteTool(bandId: string, id: string) {
  const token = localStorage.getItem('token')
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${API}/bands/${bandId}/tools/${id}`, {
    method: 'DELETE',
    headers,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }))
    throw new Error(err.error)
  }
}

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

export interface SetlistEntry {
  id: string
  gigId: string
  songId: string
  position: number
  song: {
    id: string
    title: string
    artist: string | null
    key: string | null
    duration: number | null
  }
}

export async function listSetlists(
  bandId: string,
  gigId: string
): Promise<SetlistEntry[]> {
  return request(`/bands/${bandId}/setlists?gigId=${gigId}`)
}

export async function addSongToSetlist(
  bandId: string,
  gigId: string,
  songId: string
): Promise<SetlistEntry> {
  return request(`/bands/${bandId}/setlists`, {
    method: 'POST',
    body: JSON.stringify({ gigId, songId }),
  })
}

export async function removeSongFromSetlist(bandId: string, entryId: string) {
  const token = localStorage.getItem('token')
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${API}/bands/${bandId}/setlists/${entryId}`, {
    method: 'DELETE',
    headers,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }))
    throw new Error(err.error)
  }
}

export async function reorderSetlist(
  bandId: string,
  entryId: string,
  position: number
): Promise<SetlistEntry[]> {
  return request(`/bands/${bandId}/setlists/${entryId}/reorder`, {
    method: 'PUT',
    body: JSON.stringify({ position }),
  })
}

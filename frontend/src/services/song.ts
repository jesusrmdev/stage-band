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

export interface Song {
  id: string
  bandId: string
  title: string
  artist: string | null
  key: string | null
  duration: number | null
  youtubeUrl: string | null
  spotifyUrl: string | null
  linkUltimateGuitar: string | null
  linkSongsterr: string | null
  notes: string | null
  createdAt: string
  updatedAt: string
}

export async function createSong(
  bandId: string,
  data: { title: string; artist?: string; key?: string; duration?: number; youtubeUrl?: string; spotifyUrl?: string; linkUltimateGuitar?: string; linkSongsterr?: string; notes?: string }
): Promise<Song> {
  return request(`/bands/${bandId}/songs`, {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function listSongs(
  bandId: string,
  search?: string
): Promise<Song[]> {
  const qs = search ? `?search=${encodeURIComponent(search)}` : ''
  return request(`/bands/${bandId}/songs${qs}`)
}

export async function getSong(bandId: string, id: string): Promise<Song> {
  return request(`/bands/${bandId}/songs/${id}`)
}

export async function updateSong(
  bandId: string,
  id: string,
  data: { title?: string; artist?: string; key?: string; duration?: number; youtubeUrl?: string; spotifyUrl?: string; linkUltimateGuitar?: string; linkSongsterr?: string; notes?: string }
): Promise<Song> {
  return request(`/bands/${bandId}/songs/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export async function deleteSong(bandId: string, id: string) {
  const token = localStorage.getItem('token')
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${API}/bands/${bandId}/songs/${id}`, {
    method: 'DELETE',
    headers,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }))
    throw new Error(err.error)
  }
}

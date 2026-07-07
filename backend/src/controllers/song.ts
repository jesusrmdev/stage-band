import { Response } from 'express'
import { prisma } from '../utils/prisma'
import { AuthRequest } from '../middleware/auth'

export async function createSong(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const { title, artist, key, duration, youtubeUrl, spotifyUrl, linkUltimateGuitar, linkSongsterr, notes } = req.body

  if (!title) {
    res.status(400).json({ error: 'Title is required' })
    return
  }

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })

  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const song = await prisma.song.create({
    data: { bandId, title, artist, key, duration, youtubeUrl, spotifyUrl, linkUltimateGuitar, linkSongsterr, notes },
  })

  res.status(201).json(song)
}

export async function listSongs(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })

  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const search = req.query.search as string | undefined
  const where: any = { bandId }

  if (search) {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { artist: { contains: search, mode: 'insensitive' } },
    ]
  }

  const songs = await prisma.song.findMany({
    where,
    orderBy: { title: 'asc' },
  })

  res.json(songs)
}

export async function getSong(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const id = req.params.id as string

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })

  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const song = await prisma.song.findUnique({ where: { id } })
  if (!song || song.bandId !== bandId) {
    res.status(404).json({ error: 'Song not found' })
    return
  }

  res.json(song)
}

export async function updateSong(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const id = req.params.id as string
  const { title, artist, key, duration, youtubeUrl, spotifyUrl, linkUltimateGuitar, linkSongsterr, notes } = req.body

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })

  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const existing = await prisma.song.findUnique({ where: { id } })
  if (!existing || existing.bandId !== bandId) {
    res.status(404).json({ error: 'Song not found' })
    return
  }

  const song = await prisma.song.update({
    where: { id },
    data: { title, artist, key, duration, youtubeUrl, spotifyUrl, linkUltimateGuitar, linkSongsterr, notes },
  })

  res.json(song)
}

export async function deleteSong(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const id = req.params.id as string

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })

  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const existing = await prisma.song.findUnique({ where: { id } })
  if (!existing || existing.bandId !== bandId) {
    res.status(404).json({ error: 'Song not found' })
    return
  }

  await prisma.song.delete({ where: { id } })
  res.status(204).send()
}

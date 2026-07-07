import { Response } from 'express'
import { prisma } from '../utils/prisma'
import { AuthRequest } from '../middleware/auth'

export async function listSetlists(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const gigId = req.query.gigId as string | undefined

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })
  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const where: any = { gig: { bandId } }
  if (gigId) where.gigId = gigId

  const setlists = await prisma.setlist.findMany({
    where,
    include: {
      song: {
        select: { id: true, title: true, artist: true, key: true, duration: true },
      },
    },
    orderBy: { position: 'asc' },
  })

  res.json(setlists)
}

export async function addSongToSetlist(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const { gigId, songId } = req.body

  if (!gigId || !songId) {
    res.status(400).json({ error: 'gigId and songId are required' })
    return
  }

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })
  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const gig = await prisma.gig.findUnique({ where: { id: gigId } })
  if (!gig || gig.bandId !== bandId) {
    res.status(404).json({ error: 'Gig not found' })
    return
  }

  const song = await prisma.song.findUnique({ where: { id: songId } })
  if (!song || song.bandId !== bandId) {
    res.status(404).json({ error: 'Song not found' })
    return
  }

  const existing = await prisma.setlist.findUnique({
    where: { gigId_songId: { gigId, songId } },
  })
  if (existing) {
    res.status(409).json({ error: 'Song already in setlist' })
    return
  }

  const maxPos = await prisma.setlist.findFirst({
    where: { gigId },
    orderBy: { position: 'desc' },
    select: { position: true },
  })

  const setlist = await prisma.setlist.create({
    data: { gigId, songId, position: (maxPos?.position ?? 0) + 1 },
    include: {
      song: {
        select: { id: true, title: true, artist: true, key: true, duration: true },
      },
    },
  })

  res.status(201).json(setlist)
}

export async function removeSongFromSetlist(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const id = req.params.id as string

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })
  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const entry = await prisma.setlist.findUnique({
    where: { id },
    include: { gig: { select: { bandId: true } } },
  })
  if (!entry || entry.gig.bandId !== bandId) {
    res.status(404).json({ error: 'Setlist entry not found' })
    return
  }

  await prisma.setlist.delete({ where: { id } })
  res.status(204).send()
}

export async function reorderSetlist(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const id = req.params.id as string
  const { position } = req.body

  if (typeof position !== 'number') {
    res.status(400).json({ error: 'Position is required' })
    return
  }

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })
  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const entry = await prisma.setlist.findUnique({
    where: { id },
    include: { gig: { select: { bandId: true } } },
  })
  if (!entry || entry.gig.bandId !== bandId) {
    res.status(404).json({ error: 'Setlist entry not found' })
    return
  }

  const oldPos = entry.position
  const newPos = position
  const gigId = entry.gigId

  await prisma.$transaction(async (tx) => {
    if (newPos < oldPos) {
      await tx.setlist.updateMany({
        where: { gigId, position: { gte: newPos, lt: oldPos } },
        data: { position: { increment: 1 } },
      })
    } else if (newPos > oldPos) {
      await tx.setlist.updateMany({
        where: { gigId, position: { gt: oldPos, lte: newPos } },
        data: { position: { decrement: 1 } },
      })
    }

    await tx.setlist.update({
      where: { id },
      data: { position: newPos },
    })
  })

  const entries = await prisma.setlist.findMany({
    where: { gigId },
    include: {
      song: {
        select: { id: true, title: true, artist: true, key: true, duration: true },
      },
    },
    orderBy: { position: 'asc' },
  })

  res.json(entries)
}

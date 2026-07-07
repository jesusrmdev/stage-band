import { Response } from 'express'
import { prisma } from '../utils/prisma'
import { AuthRequest } from '../middleware/auth'

export async function createGig(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const { title, date, venue, location, notes } = req.body

  if (!title || !date) {
    res.status(400).json({ error: 'Title and date are required' })
    return
  }

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })

  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const gig = await prisma.gig.create({
    data: { bandId, title, date: new Date(date), venue, location, notes },
  })

  res.status(201).json(gig)
}

export async function listGigs(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const filter = req.query.filter as string | undefined

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })

  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const now = new Date()
  const where: any = { bandId }

  if (filter === 'upcoming') {
    where.date = { gte: now }
  } else if (filter === 'past') {
    where.date = { lt: now }
  }

  const gigs = await prisma.gig.findMany({
    where,
    orderBy: { date: 'asc' },
  })

  res.json(gigs)
}

export async function getGig(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const id = req.params.id as string

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })

  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const gig = await prisma.gig.findUnique({ where: { id } })
  if (!gig || gig.bandId !== bandId) {
    res.status(404).json({ error: 'Gig not found' })
    return
  }

  res.json(gig)
}

export async function updateGig(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const id = req.params.id as string
  const { title, date, venue, location, notes } = req.body

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })

  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const existing = await prisma.gig.findUnique({ where: { id } })
  if (!existing || existing.bandId !== bandId) {
    res.status(404).json({ error: 'Gig not found' })
    return
  }

  const gig = await prisma.gig.update({
    where: { id },
    data: { title, date: date ? new Date(date) : undefined, venue, location, notes },
  })

  res.json(gig)
}

export async function deleteGig(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const id = req.params.id as string

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })

  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const existing = await prisma.gig.findUnique({ where: { id } })
  if (!existing || existing.bandId !== bandId) {
    res.status(404).json({ error: 'Gig not found' })
    return
  }

  await prisma.gig.delete({ where: { id } })
  res.status(204).send()
}

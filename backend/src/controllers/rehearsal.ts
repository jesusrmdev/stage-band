import { Response } from 'express'
import { prisma } from '../utils/prisma'
import { AuthRequest } from '../middleware/auth'

export async function createRehearsal(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const { title, date, location, notes } = req.body

  if (!date) {
    res.status(400).json({ error: 'Date is required' })
    return
  }

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })

  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const rehearsal = await prisma.rehearsal.create({
    data: { bandId, title, date: new Date(date), location, notes },
  })

  res.status(201).json(rehearsal)
}

export async function listRehearsals(req: AuthRequest, res: Response) {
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

  const rehearsals = await prisma.rehearsal.findMany({
    where,
    orderBy: { date: 'asc' },
  })

  res.json(rehearsals)
}

export async function getRehearsal(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const id = req.params.id as string

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })

  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const rehearsal = await prisma.rehearsal.findUnique({ where: { id } })
  if (!rehearsal || rehearsal.bandId !== bandId) {
    res.status(404).json({ error: 'Rehearsal not found' })
    return
  }

  res.json(rehearsal)
}

export async function updateRehearsal(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const id = req.params.id as string
  const { title, date, location, notes } = req.body

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })

  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const existing = await prisma.rehearsal.findUnique({ where: { id } })
  if (!existing || existing.bandId !== bandId) {
    res.status(404).json({ error: 'Rehearsal not found' })
    return
  }

  const rehearsal = await prisma.rehearsal.update({
    where: { id },
    data: { title, date: date ? new Date(date) : undefined, location, notes },
  })

  res.json(rehearsal)
}

export async function deleteRehearsal(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const id = req.params.id as string

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })

  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const existing = await prisma.rehearsal.findUnique({ where: { id } })
  if (!existing || existing.bandId !== bandId) {
    res.status(404).json({ error: 'Rehearsal not found' })
    return
  }

  await prisma.rehearsal.delete({ where: { id } })
  res.status(204).send()
}

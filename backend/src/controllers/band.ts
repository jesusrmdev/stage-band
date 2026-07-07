import { Response } from 'express'
import { prisma } from '../utils/prisma'
import { AuthRequest } from '../middleware/auth'

export async function createBand(req: AuthRequest, res: Response) {
  const { name, description } = req.body

  if (!name) {
    res.status(400).json({ error: 'Band name is required' })
    return
  }

  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

  const band = await prisma.band.create({
    data: {
      name,
      slug,
      description,
      members: {
        create: { userId: req.userId!, role: 'OWNER' },
      },
    },
    include: { members: true },
  })

  res.status(201).json(band)
}

export async function listBands(req: AuthRequest, res: Response) {
  const memberships = await prisma.member.findMany({
    where: { userId: req.userId },
    include: {
      band: {
        select: {
          id: true,
          name: true,
          slug: true,
          description: true,
          image: true,
          _count: { select: { members: true } },
        },
      },
    },
  })

  res.json(memberships.map((m) => m.band))
}

export async function getBand(req: AuthRequest, res: Response) {
  const id = req.params.id as string

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId: id } },
    include: { band: true },
  })

  if (!member) {
    res.status(404).json({ error: 'Band not found' })
    return
  }

  res.json(member.band)
}

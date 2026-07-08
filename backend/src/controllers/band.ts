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

export async function updateBand(req: AuthRequest, res: Response) {
  const id = req.params.id as string
  const { name, description, image } = req.body

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId: id } },
  })
  if (!member) {
    res.status(404).json({ error: 'Band not found' })
    return
  }

  const data: Record<string, unknown> = {}
  if (name !== undefined) data.name = name
  if (description !== undefined) data.description = description
  if (image !== undefined) data.image = image
  if (name !== undefined) {
    data.slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  const band = await prisma.band.update({
    where: { id },
    data,
  })

  res.json(band)
}

export async function deleteBand(req: AuthRequest, res: Response) {
  const id = req.params.id as string

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId: id } },
  })
  if (!member || member.role !== 'OWNER') {
    res.status(403).json({ error: 'Only the band owner can delete the band' })
    return
  }

  await prisma.band.delete({ where: { id } })
  res.status(204).send()
}

export async function transferOwnership(req: AuthRequest, res: Response) {
  const id = req.params.id as string
  const { memberId } = req.body

  if (!memberId) {
    res.status(400).json({ error: 'memberId is required' })
    return
  }

  const currentMember = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId: id } },
  })
  if (!currentMember || currentMember.role !== 'OWNER') {
    res.status(403).json({ error: 'Only the band owner can transfer ownership' })
    return
  }

  const target = await prisma.member.findUnique({ where: { id: memberId } })
  if (!target || target.bandId !== id) {
    res.status(404).json({ error: 'Member not found in this band' })
    return
  }

  if (target.role === 'OWNER') {
    res.status(400).json({ error: 'Target member is already the owner' })
    return
  }

  await prisma.$transaction([
    prisma.member.update({
      where: { id: target.id },
      data: { role: 'OWNER' },
    }),
    prisma.member.update({
      where: { id: currentMember.id },
      data: { role: 'MEMBER' },
    }),
  ])

  res.json({ message: 'Ownership transferred' })
}

export async function leaveBand(req: AuthRequest, res: Response) {
  const id = req.params.id as string

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId: id } },
  })
  if (!member) {
    res.status(404).json({ error: 'Not a member of this band' })
    return
  }

  if (member.role === 'OWNER') {
    const ownerCount = await prisma.member.count({
      where: { bandId: id, role: 'OWNER' },
    })
    if (ownerCount <= 1) {
      res.status(403).json({
        error: 'Transfer ownership before leaving, or delete the band',
      })
      return
    }
  }

  await prisma.member.delete({ where: { id: member.id } })
  res.status(204).send()
}

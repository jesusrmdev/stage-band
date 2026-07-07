import { Response } from 'express'
import crypto from 'crypto'
import { prisma } from '../utils/prisma'
import { AuthRequest } from '../middleware/auth'

export async function listMembers(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })
  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const members = await prisma.member.findMany({
    where: { bandId },
    include: {
      user: { select: { id: true, name: true, email: true, avatar: true } },
    },
    orderBy: { createdAt: 'asc' },
  })

  res.json(members)
}

export async function inviteMember(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const { email } = req.body

  if (!email) {
    res.status(400).json({ error: 'Email is required' })
    return
  }

  const currentMember = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })
  if (!currentMember || currentMember.role !== 'OWNER') {
    res.status(403).json({ error: 'Only the band owner can invite members' })
    return
  }

  const existingMember = await prisma.member.findFirst({
    where: { band: { id: bandId }, user: { email } },
    include: { user: { select: { email: true } } },
  })
  if (existingMember) {
    res.status(409).json({ error: 'User is already a member' })
    return
  }

  const pendingInvitation = await prisma.invitation.findFirst({
    where: { bandId, email, status: 'PENDING' },
  })
  if (pendingInvitation) {
    res.status(409).json({ error: 'Invitation already sent to this email' })
    return
  }

  const token = crypto.randomBytes(32).toString('hex')
  const invitation = await prisma.invitation.create({
    data: {
      bandId,
      email,
      token,
      invitedById: req.userId!,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  })

  res.status(201).json(invitation)
}

export async function removeMember(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const memberId = req.params.memberId as string

  const currentMember = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })
  if (!currentMember || currentMember.role !== 'OWNER') {
    res.status(403).json({ error: 'Only the band owner can remove members' })
    return
  }

  const target = await prisma.member.findUnique({ where: { id: memberId } })
  if (!target || target.bandId !== bandId) {
    res.status(404).json({ error: 'Member not found' })
    return
  }

  if (target.role === 'OWNER') {
    res.status(403).json({ error: 'Cannot remove the band owner' })
    return
  }

  await prisma.member.delete({ where: { id: memberId } })
  res.status(204).send()
}

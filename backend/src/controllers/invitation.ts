import { Response } from 'express'
import { prisma } from '../utils/prisma'
import { AuthRequest } from '../middleware/auth'

export async function listPending(req: AuthRequest, res: Response) {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    select: { email: true },
  })

  const invitations = await prisma.invitation.findMany({
    where: { email: user!.email, status: 'PENDING' },
    include: {
      band: { select: { id: true, name: true } },
      invitedBy: { select: { name: true } },
    },
    orderBy: { createdAt: 'desc' },
  })

  res.json(invitations)
}

export async function acceptInvitation(req: AuthRequest, res: Response) {
  const token = req.params.token as string

  const invitation = await prisma.invitation.findUnique({
    where: { token },
    include: { band: true },
  })

  if (!invitation || invitation.status !== 'PENDING') {
    res.status(404).json({ error: 'Invalid or expired invitation' })
    return
  }

  if (invitation.expiresAt < new Date()) {
    await prisma.invitation.update({
      where: { id: invitation.id },
      data: { status: 'EXPIRED' },
    })
    res.status(410).json({ error: 'Invitation has expired' })
    return
  }

  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    select: { email: true },
  })
  if (user!.email !== invitation.email) {
    res.status(403).json({ error: 'This invitation was sent to a different email' })
    return
  }

  await prisma.$transaction([
    prisma.member.create({
      data: {
        userId: req.userId!,
        bandId: invitation.bandId,
        role: invitation.role,
      },
    }),
    prisma.invitation.update({
      where: { id: invitation.id },
      data: { status: 'ACCEPTED' },
    }),
  ])

  res.json({ message: 'Invitation accepted', band: invitation.band })
}

export async function rejectInvitation(req: AuthRequest, res: Response) {
  const token = req.params.token as string

  const invitation = await prisma.invitation.findUnique({ where: { token } })
  if (!invitation || invitation.status !== 'PENDING') {
    res.status(404).json({ error: 'Invalid or expired invitation' })
    return
  }

  await prisma.invitation.update({
    where: { id: invitation.id },
    data: { status: 'EXPIRED' },
  })

  res.json({ message: 'Invitation rejected' })
}

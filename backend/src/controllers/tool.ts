import { Response } from 'express'
import { prisma } from '../utils/prisma'
import { AuthRequest } from '../middleware/auth'

export async function createTool(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const { name, url, icon, category } = req.body

  if (!name) {
    res.status(400).json({ error: 'Name is required' })
    return
  }

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })
  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const maxPos = await prisma.tool.findFirst({
    where: { bandId },
    orderBy: { position: 'desc' },
    select: { position: true },
  })

  const tool = await prisma.tool.create({
    data: { bandId, name, url, icon, category, position: (maxPos?.position ?? 0) + 1 },
  })

  res.status(201).json(tool)
}

export async function listTools(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })
  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const tools = await prisma.tool.findMany({
    where: { bandId },
    orderBy: { position: 'asc' },
  })

  res.json(tools)
}

export async function updateTool(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const id = req.params.id as string
  const { name, url, icon, category } = req.body

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })
  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const existing = await prisma.tool.findUnique({ where: { id } })
  if (!existing || existing.bandId !== bandId) {
    res.status(404).json({ error: 'Tool not found' })
    return
  }

  const tool = await prisma.tool.update({
    where: { id },
    data: { name, url, icon, category },
  })

  res.json(tool)
}

export async function deleteTool(req: AuthRequest, res: Response) {
  const bandId = req.params.bandId as string
  const id = req.params.id as string

  const member = await prisma.member.findUnique({
    where: { userId_bandId: { userId: req.userId!, bandId } },
  })
  if (!member) {
    res.status(403).json({ error: 'Not a member of this band' })
    return
  }

  const existing = await prisma.tool.findUnique({ where: { id } })
  if (!existing || existing.bandId !== bandId) {
    res.status(404).json({ error: 'Tool not found' })
    return
  }

  await prisma.tool.delete({ where: { id } })
  res.status(204).send()
}

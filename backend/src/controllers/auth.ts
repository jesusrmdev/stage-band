import { Response } from 'express'
import bcrypt from 'bcrypt'
import { prisma } from '../utils/prisma'
import { signToken } from '../utils/jwt'
import { AuthRequest } from '../middleware/auth'

export async function register(req: AuthRequest, res: Response) {
  const { email, password, name } = req.body

  if (!email || !password || !name) {
    res.status(400).json({ error: 'Email, password and name required' })
    return
  }

  const exists = await prisma.user.findUnique({ where: { email } })
  if (exists) {
    res.status(409).json({ error: 'Email already registered' })
    return
  }

  const hashed = await bcrypt.hash(password, 10)
  const user = await prisma.user.create({
    data: { email, password: hashed, name },
    select: { id: true, email: true, name: true },
  })

  const token = signToken({ userId: user.id })
  res.status(201).json({ user, token })
}

export async function login(req: AuthRequest, res: Response) {
  const { email, password } = req.body

  if (!email || !password) {
    res.status(400).json({ error: 'Email and password required' })
    return
  }

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user || !user.password) {
    res.status(401).json({ error: 'Invalid credentials' })
    return
  }

  const valid = await bcrypt.compare(password, user.password)
  if (!valid) {
    res.status(401).json({ error: 'Invalid credentials' })
    return
  }

  const token = signToken({ userId: user.id })
  res.json({
    user: { id: user.id, email: user.email, name: user.name },
    token,
  })
}

export async function me(req: AuthRequest, res: Response) {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    select: { id: true, email: true, name: true, avatar: true },
  })
  if (!user) {
    res.status(404).json({ error: 'User not found' })
    return
  }
  res.json(user)
}

export async function updateProfile(req: AuthRequest, res: Response) {
  const { name } = req.body

  const user = await prisma.user.update({
    where: { id: req.userId },
    data: { name },
    select: { id: true, email: true, name: true, avatar: true },
  })

  res.json(user)
}

export async function changePassword(req: AuthRequest, res: Response) {
  const { currentPassword, newPassword } = req.body

  if (!currentPassword || !newPassword) {
    res.status(400).json({ error: 'Current password and new password required' })
    return
  }

  if (newPassword.length < 6) {
    res.status(400).json({ error: 'New password must be at least 6 characters' })
    return
  }

  const user = await prisma.user.findUnique({ where: { id: req.userId } })
  if (!user || !user.password) {
    res.status(404).json({ error: 'User not found' })
    return
  }

  const valid = await bcrypt.compare(currentPassword, user.password)
  if (!valid) {
    res.status(401).json({ error: 'Current password is incorrect' })
    return
  }

  const hashed = await bcrypt.hash(newPassword, 10)
  await prisma.user.update({
    where: { id: req.userId },
    data: { password: hashed },
  })

  res.json({ message: 'Password updated' })
}

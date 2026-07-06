import { Request, Response, NextFunction } from 'express'
import { verifyToken } from '../utils/jwt'
import { prisma } from '../utils/prisma'

export interface AuthRequest extends Request {
  userId?: string
}

export async function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Unauthorized' })
    return
  }

  const token = header.slice(7)
  const payload = verifyToken(token)
  if (!payload) {
    res.status(401).json({ error: 'Invalid token' })
    return
  }

  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
    select: { id: true },
  })
  if (!user) {
    res.status(401).json({ error: 'User not found' })
    return
  }

  req.userId = user.id
  next()
}

import jwt, { type JwtPayload } from 'jsonwebtoken'

const secret = process.env.JWT_SECRET
if (!secret) {
  throw new Error('JWT_SECRET environment variable is required')
}

const jwtSecret: string = secret

export interface AuthTokenPayload extends JwtPayload {
  userId: string
}

export function signToken(payload: { userId: string }): string {
  return jwt.sign(payload, jwtSecret, { expiresIn: '7d' })
}

export function verifyToken(token: string): AuthTokenPayload | null {
  try {
    const decoded = jwt.verify(token, jwtSecret)
    if (typeof decoded !== 'object' || decoded === null || !('userId' in decoded) || typeof decoded.userId !== 'string') {
      return null
    }
    return decoded as AuthTokenPayload
  } catch {
    return null
  }
}

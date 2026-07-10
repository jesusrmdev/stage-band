import { Router } from 'express'
import { register, login, me, updateProfile, changePassword } from '../controllers/auth'
import { authMiddleware } from '../middleware/auth'

const router = Router()

router.post('/register', register)
router.post('/login', login)
router.get('/me', authMiddleware, me)
router.put('/me', authMiddleware, updateProfile)
router.put('/password', authMiddleware, changePassword)

export default router

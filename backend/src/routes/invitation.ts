import { Router } from 'express'
import {
  listPending,
  acceptInvitation,
  rejectInvitation,
} from '../controllers/invitation'
import { authMiddleware } from '../middleware/auth'

const router = Router()

router.use(authMiddleware)

router.get('/pending', listPending)
router.post('/:token/accept', acceptInvitation)
router.post('/:token/reject', rejectInvitation)

export default router

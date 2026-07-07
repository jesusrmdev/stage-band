import { Router } from 'express'
import { listMembers, inviteMember, removeMember } from '../controllers/member'
import { authMiddleware } from '../middleware/auth'

const router = Router({ mergeParams: true })

router.use(authMiddleware)

router.get('/', listMembers)
router.post('/invite', inviteMember)
router.delete('/:memberId', removeMember)

export default router

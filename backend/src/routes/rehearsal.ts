import { Router } from 'express'
import {
  createRehearsal,
  listRehearsals,
  getRehearsal,
  updateRehearsal,
  deleteRehearsal,
} from '../controllers/rehearsal'
import { authMiddleware } from '../middleware/auth'

const router = Router({ mergeParams: true })

router.use(authMiddleware)

router.post('/', createRehearsal)
router.get('/', listRehearsals)
router.get('/:id', getRehearsal)
router.put('/:id', updateRehearsal)
router.delete('/:id', deleteRehearsal)

export default router

import { Router } from 'express'
import {
  createGig,
  listGigs,
  getGig,
  updateGig,
  deleteGig,
} from '../controllers/gig'
import { authMiddleware } from '../middleware/auth'

const router = Router({ mergeParams: true })

router.use(authMiddleware)

router.post('/', createGig)
router.get('/', listGigs)
router.get('/:id', getGig)
router.put('/:id', updateGig)
router.delete('/:id', deleteGig)

export default router

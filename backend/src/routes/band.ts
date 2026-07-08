import { Router } from 'express'
import {
  createBand,
  listBands,
  getBand,
  updateBand,
  deleteBand,
  transferOwnership,
  leaveBand,
} from '../controllers/band'
import { authMiddleware } from '../middleware/auth'

const router = Router()

router.use(authMiddleware)

router.post('/', createBand)
router.get('/', listBands)
router.get('/:id', getBand)
router.put('/:id', updateBand)
router.delete('/:id', deleteBand)
router.post('/:id/transfer', transferOwnership)
router.post('/:id/leave', leaveBand)

export default router

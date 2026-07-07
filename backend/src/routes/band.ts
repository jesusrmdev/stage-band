import { Router } from 'express'
import { createBand, listBands, getBand } from '../controllers/band'
import { authMiddleware } from '../middleware/auth'

const router = Router()

router.use(authMiddleware)

router.post('/', createBand)
router.get('/', listBands)
router.get('/:id', getBand)

export default router

import { Router } from 'express'
import {
  listSetlists,
  addSongToSetlist,
  removeSongFromSetlist,
  reorderSetlist,
} from '../controllers/setlist'
import { authMiddleware } from '../middleware/auth'

const router = Router({ mergeParams: true })

router.use(authMiddleware)

router.get('/', listSetlists)
router.post('/', addSongToSetlist)
router.delete('/:id', removeSongFromSetlist)
router.put('/:id/reorder', reorderSetlist)

export default router

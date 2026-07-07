import { Router } from 'express'
import {
  createSong,
  listSongs,
  getSong,
  updateSong,
  deleteSong,
} from '../controllers/song'
import { authMiddleware } from '../middleware/auth'

const router = Router({ mergeParams: true })

router.use(authMiddleware)

router.post('/', createSong)
router.get('/', listSongs)
router.get('/:id', getSong)
router.put('/:id', updateSong)
router.delete('/:id', deleteSong)

export default router

import { Router } from 'express'
import { createTool, listTools, updateTool, deleteTool } from '../controllers/tool'
import { authMiddleware } from '../middleware/auth'

const router = Router({ mergeParams: true })

router.use(authMiddleware)

router.post('/', createTool)
router.get('/', listTools)
router.put('/:id', updateTool)
router.delete('/:id', deleteTool)

export default router

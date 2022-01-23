import { Router } from 'express'
import main from './main'
import health from './health'

const router = Router()

router.use('/', main)
router.use('/health', health)

export default router

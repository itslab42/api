import { Router } from 'express'
import main from './main'
import health from './health'
import notFound from './notFound'

const router = Router()

router.use('/', main)
router.use('/health', health)
router.use('*', notFound)

export default router

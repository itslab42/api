import { Router } from 'express'
import main from './main'
import auth from './auth'
import users from './users'
import health from './health'
import notFound from './notFound'
import locations from './locations'

const router = Router()

router.use('/', main)
router.use('/auth', auth)
router.use('/users', users)
router.use('/health', health)
router.use('/locations', locations)
router.use('*', notFound)

export default router

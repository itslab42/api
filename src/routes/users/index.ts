import { Router } from 'express'
import { showMe } from './controller'
import { authorize } from '@services/Auth'

const router = Router()

router.get('/me', authorize(), showMe)

export default router

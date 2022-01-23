import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => {
  res.json({
    status: 'ok',
    requestId: Math.random().toString(32).substring(2, 15),
    author: {
      name: 'Arpit Patidar',
      email: 'arpit.ptdr@hotmail.com',
      discord: 'arpit#8586'
    }
  })
})

export default router

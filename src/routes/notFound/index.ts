import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => {
  res
    .status(404)
    .send(
      `<div style="font-family: monospace; letter-spacing: 1px; font-size: 1.25rem; text-align: center">404 Page Not Found.</div>`
    )
})

export default router

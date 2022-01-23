import { Router } from 'express'
import { apiRoot } from '@config'

const router = Router()

router.get('/', (req, res) => {
  res.send(
    `<div style="font-family: monospace; letter-spacing: 1px; font-size: 1rem"><div style="text-align: center; font-size: 2rem">Helloware API</div><div style="margin-top: 2rem"><div>Public endpoints</div><div><ul><li><a href="${apiRoot}/health">/health</a></li></ul></div></div></div>`
  )
})

export default router

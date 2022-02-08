import { Router } from 'express'
import { celebrate, Joi } from 'celebrate'
import { login, purge } from './controllers'
import { authorize } from '@services/Auth'

const router = Router()

router.post(
  '/login',
  celebrate({
    body: Joi.object({
      email: Joi.string().email().required(),
      password: Joi.string()
        .regex(
          /^.*(?=.{8,})(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[&"'(\-_)=~#{[|`\\^@\]}$*¨£µ%,;:!?./§+]).*$/
        )
        .required()
    })
  }),
  login
)

router.delete('/token', authorize(), purge)

export default router

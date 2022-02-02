import { Router } from 'express'
import { celebrate, Joi } from 'celebrate'
import { login } from './controllers'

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

export default router

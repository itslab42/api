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
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
        )
        .required()
    })
  }),
  login
)

export default router

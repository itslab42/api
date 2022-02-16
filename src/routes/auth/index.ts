import { Router } from 'express'
import { celebrate, Joi } from 'celebrate'
import { login, guestAuth, purge } from './controllers'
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

// @Todo - probably allow only radius to access this terminal by some means dunno
router.post(
  '/guests',
  celebrate({
    body: Joi.object({
      userId: Joi.string()
        .regex(/^[0-9a-fA-F]{24}$/)
        .required(),
      macAddress: Joi.string()
        .regex(/^((?:[a-fA-F0-9]{2}[:.-]){5}[a-fA-F0-9]{2})$/)
        .required()
    })
  }),
  guestAuth
)

router.delete('/token', authorize(), purge)

export default router

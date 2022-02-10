import { Router } from 'express'
import { celebrate, Joi } from 'celebrate'
import { checkEmail, checkUsername, create, showMe, index } from './controller'
import { authorize } from '@services/Auth'

const router = Router()

router.get(
  '/checkEmailAvailability',
  celebrate({
    query: {
      email: Joi.string().email().required()
    }
  }),
  checkEmail
)

router.get(
  '/checkUsernameAvailability',
  celebrate({
    query: {
      username: Joi.string().alphanum().min(3).max(16).required()
    }
  }),
  checkUsername
)

router.get('/me', authorize(), showMe)

router.get(
  '/index',
  celebrate({
    query: {
      role: Joi.string().valid('user', 'customer').required()
    }
  }),
  authorize(['admin']),
  index
)

router.post(
  '/create',
  celebrate({
    body: {
      username: Joi.string().alphanum().min(3).max(16).required(),
      email: Joi.string().email().required(),
      password: Joi.string()
        .regex(
          /^.*(?=.{8,})(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[&"'(\-_)=~#{[|`\\^@\]}$*¨£µ%,;:!?./§+]).*$/
        )
        .required(),
      role: Joi.string().valid('user', 'customer').default('user')
    }
  }),
  authorize(['admin']),
  create
)

export default router

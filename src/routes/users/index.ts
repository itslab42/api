import { Router } from 'express'
import { celebrate, Joi } from 'celebrate'
import {
  checkEmail,
  checkUsername,
  create,
  showMe,
  index,
  getById,
  purge,
  update,
  updatePassword,
  indexGuest,
  createGuest,
  purgeGuests
} from './controller'
import { authorize } from '@services/Auth'

const router = Router()

router.get(
  '/',
  celebrate({
    query: {
      role: Joi.string().valid('user', 'customer').required()
    }
  }),
  // if customer only share this users
  authorize(['admin', 'customer']),
  index
)

router.get(
  '/byId/:_id',
  celebrate({
    params: {
      _id: Joi.string()
        .regex(/^[0-9a-fA-F]{24}$/)
        .required()
    }
  }),
  authorize(['admin', 'customer']),
  // @todo - customer can only get users, admins can get users and customers
  getById
)

router.get('/me', authorize(), showMe)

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

router.put(
  '/:_id',
  celebrate({
    body: {
      user: Joi.object({
        username: Joi.string().min(3),
        email: Joi.string().email(),
        status: Joi.number().valid(0, 1, 2).required(),
        role: Joi.string().valid('user', 'customer', 'admin').required()
      })
    },
    params: {
      _id: Joi.string()
        .regex(/^[0-9a-fA-F]{24}$/)
        .required()
    }
  }),
  update
)

router.put(
  '/:_id/password',
  celebrate({
    body: Joi.object({
      currentPassword: Joi.string().required(),
      newPassword: Joi.string()
        .regex(
          /^.*(?=.{8,})(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[&"'(\-_)=~#{[|`\\^@\]}$*¨£µ%,;:!?./§+]).*$/
        )
        .required(),
      repeatPassword: Joi.string().valid(Joi.ref('newPassword')).required()
    }),
    params: Joi.object({
      _id: Joi.string()
        .regex(/^[0-9a-fA-F]{24}$/)
        .required()
    })
  }),
  authorize(['customer', 'admin']),
  updatePassword
)

router.delete(
  '/:_id',
  celebrate({
    params: {
      _id: Joi.string()
        .regex(/^[0-9a-fA-F]{24}$/)
        .required()
    }
  }),
  authorize(['admin', 'customer']),
  // @Todo - customer cannot delete admin and admin cannot delete users
  purge
)

router.get('/guest', authorize(['customer']), indexGuest)

router.post(
  '/create/guest',
  celebrate({
    body: Joi.object({
      name: Joi.string().required(),
      email: Joi.string().email(),
      number: Joi.number(),
      mac: Joi.string()
        .regex(/^([0-9a-fA-F]{2}[:-]?){5}([0-9a-fA-F]{2})$/)
        .required(),
      user: Joi.string()
        .regex(/^[0-9a-fA-F]{24}$/)
        .required(),
      fields: Joi.object()
    })
  }),
  authorize(['customer']),
  createGuest
)
//@Todo - only customer that create the guest can delete him
router.delete(
  '/guests/:_id',
  celebrate({
    params: {
      _id: Joi.string()
        .regex(/^[0-9a-fA-F]{24}$/)
        .required()
    }
  }),
  authorize(['customer']),
  purgeGuests
)

export default router

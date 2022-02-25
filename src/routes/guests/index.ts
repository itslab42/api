import { Router } from 'express'
import { celebrate, Joi } from 'celebrate'
import { sendOTP, verifyOTP } from './controllers'

const router = Router()

router.post(
  '/sendOTP',
  celebrate({
    body: Joi.object({
      number: Joi.string().required()
    })
  }),
  sendOTP
)

router.post(
  '/verifyOTP',
  celebrate({
    body: Joi.object({
      number: Joi.string().required(),
      otp: Joi.string().required(),
      hash: Joi.string().required()
    })
  }),
  verifyOTP
)

export default router

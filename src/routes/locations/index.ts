import { Router } from 'express'
import { celebrate, Joi } from 'celebrate'
import { authorize } from '@services/Auth'
import { create, index, purge } from './controllers'

const router = Router()

router.get('/', authorize(['customer']), index)

router.post(
  '/create',
  celebrate({
    body: Joi.object({
      name: Joi.string().alphanum().min(3).max(16).required(),
      group: Joi.string().required(),
      preset: Joi.string(),
      device: Joi.string().required(),
      // @move this to presets, bandwidth and other setting will be set in preset
      bandwidth: Joi.string(),
      type: Joi.string().required()
    })
  }),
  authorize(['customer']),
  create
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
  authorize(['customer']),
  purge
)

export default router

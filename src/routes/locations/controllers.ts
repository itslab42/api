import { Request, Response } from 'express'
import asyncHandler from 'express-async-handler'
import { LocationModel } from '@models'
import { APIError } from '@errors'

export const index = asyncHandler(async (req: Request, res: Response) => {
  const locations = await LocationModel.findByOwner(req.user._id)
  res.json({ data: locations })
})

export const create = asyncHandler(async (req: Request, res: Response) => {
  const { name, group, preset, device, type } = req.body
  const location = await LocationModel.create({
    name,
    group,
    preset,
    device,
    type,
    owner: req.user._id
  })
  await location.save()
  res.json({ message: 'Location created successfully' })
})

export const purge = asyncHandler(async (req: Request, res: Response) => {
  const { _id } = req.params

  try {
    await LocationModel.deleteOne({ _id })
    res.json({ message: 'User deleted successfully' })
  } catch (error) {
    throw new APIError('Error', 500, 'something went wrong')
  }
})

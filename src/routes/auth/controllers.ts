import { Request, Response } from 'express'
import { verify } from 'argon2'
import { sign } from 'jsonwebtoken'
import asyncHandler from 'express-async-handler'
import { GuestModel, UserModel } from '@models'
import { jwtSecret } from '@config'
import { APIError, UnauthorizedError } from '@errors'

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body

  const userRecord = await UserModel.findOne({ email }).exec()
  if (!userRecord) throw new UnauthorizedError('Username or Password incorrect')

  const validPassword = await verify(userRecord.password, password)
  if (validPassword) {
    const token = sign(
      {
        id: userRecord._id,
        secret: userRecord.secret
      },
      jwtSecret,
      { expiresIn: '3d' }
    )
    res.status(201).json({ token })
  } else throw new UnauthorizedError('Username or Password incorrect')
})

export const guestAuth = asyncHandler(async (req: Request, res: Response) => {
  const { userId, macAddress } = req.body

  const guestRecord = await GuestModel.findById(userId).exec()
  if (!guestRecord) throw new APIError('NotFound', 404, 'Guest not found')

  if (guestRecord.mac === macAddress) res.json({ isAuth: true })
  else
    throw new UnauthorizedError('MacAddress does not match the one in database')
})

export const purge = asyncHandler(async (req: Request, res: Response) => {
  // @Todo - better error handling
  const response = await UserModel.findByIdAndUpdate(req.user._id, {
    secret: Math.random().toString(32).substring(2)
  }).exec()

  if (response) res.json({ message: 'access token has been purged' })
  else throw new Error('something is wrong with mongodb')
})

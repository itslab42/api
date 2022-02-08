import { Request, Response } from 'express'
import { verify } from 'argon2'
import { sign } from 'jsonwebtoken'
import asyncHandler from 'express-async-handler'
import { UserModel } from '@models'
import { jwtSecret } from '@config'
import { UnauthorizedError } from '@errors'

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
    res.json({ token })
  } else throw new UnauthorizedError('Username or Password incorrect')
})

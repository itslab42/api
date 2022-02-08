import { NextFunction, Request, Response } from 'express'
import { Types } from 'mongoose'
import { verify } from 'jsonwebtoken'
import asyncHandler from 'express-async-handler'
import { jwtSecret } from '@config'
import { UserModel } from '@models'
import { Forbidden, UnauthorizedError } from '@errors'
import { getTokenFromHeader } from '@utils'

export const authorize = (roles: string[] = []) =>
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const token = getTokenFromHeader(req)
    if (!token) throw new UnauthorizedError('No Auth token found')
    if (!/^[0-9a-zA-Z]*\.[0-9a-zA-Z]*\.[0-9a-zA-Z-_]*$/.test(token))
      throw new UnauthorizedError('Invalid Token Format')

    try {
      const tokenUser = verify(token, jwtSecret)

      // @Todo - fix this webstorm issue
      if (
        tokenUser &&
        typeof tokenUser !== 'string' &&
        tokenUser.id &&
        tokenUser.secret
      ) {
        if (!Types.ObjectId.isValid(tokenUser.id))
          throw new UnauthorizedError('Invalid Token')

        const userRecord = await UserModel.findById(tokenUser.id).exec()
        if (userRecord) {
          if (userRecord.secret !== tokenUser.secret)
            throw new UnauthorizedError('Invalid Token')
          if (roles.length && !roles.includes(userRecord.role))
            throw new Forbidden()

          const user = userRecord.toObject()
          Reflect.set(user, '_id', userRecord._id.toString())
          Reflect.deleteProperty(user, 'password')
          Reflect.deleteProperty(user, 'secret')
          Reflect.deleteProperty(user, '__v')

          req.user = user
          next()
        } else throw new UnauthorizedError('Invalid Token')
      }
    } catch (error) {
      if (error instanceof Error) {
        if (error.name === 'TokenExpiredError')
          throw new UnauthorizedError('Token Expired')
        else if (
          error.name === 'JsonWebTokenError' ||
          error.name === 'NotBeforeError'
        )
          throw new UnauthorizedError('Invalid Token')
        else next(error)
      } else next(error)
    }
  })

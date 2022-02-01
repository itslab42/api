import { Request, Response } from 'express'
import { verify as verifyPassword } from 'argon2'
import { UserModel } from '@models/User'
import { sign } from 'jsonwebtoken'
import { error as sendError } from '../../utils/response'
import { jwtSecret } from '@config'

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body
  // @TODO - better validation message
  // if (!email || !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email))
  //   res.json({ success: false, message: 'Please enter valid email' })
  // if (!password)
  //   res.json({ success: false, message: 'Please enter valid password' })

  const userRecord = await UserModel.findOne({ email }).exec()
  // @TODO error - user or password invalid
  if (!userRecord) {
    return sendError(res, 401, {
      code: 'UnAuthorised',
      HttpStatusCode: 401,
      message: 'username or password incorrect'
    })
    // @Todo - throw APIError instead of custom error
    // throw new APIError('Unauthorized', 401, 'User not registered')
  }

  const validPassword = await verifyPassword(userRecord.password, password)
  if (validPassword) {
    const token = sign(
      {
        id: userRecord._id,
        secret: userRecord.secret
      },
      jwtSecret,
      { expiresIn: '3d' }
    )

    const user = userRecord.toObject()
    Reflect.deleteProperty(user, 'password')
    Reflect.deleteProperty(user, 'secret')
    return res.json({ user, token })
  } else {
    return sendError(res, 401, {
      code: 'UnAuthorised',
      HttpStatusCode: 401,
      message: 'username or password incorrect'
    })
    // throw new APIError('Unauthorized', 401, 'Invalid Password')
  }
}

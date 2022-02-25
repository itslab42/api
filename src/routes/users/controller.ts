import { Request, Response } from 'express'
import asyncHandler from 'express-async-handler'
import { UserModel, GuestModel } from '@models'
import {
  APIError,
  BadRequest,
  Conflict,
  InternalError,
  UnauthorizedError
} from '@errors'
import { hash, verify } from 'argon2'

export const showMe = (req: Request, res: Response) => {
  res.json(req.user)
}

export const checkEmail = asyncHandler(async (req: Request, res: Response) => {
  const { email } = req.query

  const user = await UserModel.findOne({ email }).exec()
  if (!user) res.json({ message: 'email available' })
  else throw new Conflict('This emails is taken. Try another')
})

export const checkUsername = asyncHandler(
  async (req: Request, res: Response) => {
    const { username } = req.query

    const user = await UserModel.findOne({ username }).exec()
    if (!user) res.json({ message: 'username available' })
    else throw new Conflict('This username is taken. Try another')
  }
)

export const create = asyncHandler(async (req: Request, res: Response) => {
  const { role, username, email, password } = req.body

  const user = await UserModel.findOne({
    $or: [{ username }, { email }]
  }).exec()
  if (user)
    throw new BadRequest(
      user.username === username
        ? 'Username already in use'
        : 'Email already in use'
    )

  const passHash = await hash(password)
  const userRecord = await UserModel.create({
    username,
    role,
    email,
    password: passHash
  })
  await userRecord.save()
  res.json({ message: 'User created successfully' })
})

export const index = asyncHandler(async (req: Request, res: Response) => {
  const { role } = req.query

  // Todo - hide password and all
  const users = await UserModel.findByRole(role as string)
  res.json({ data: users })
})

export const getById = asyncHandler(async (req: Request, res: Response) => {
  const { _id } = req.params

  // Todo - hide password and all
  const user = await UserModel.findById({ _id })
  res.json({ data: user })
})

export const update = asyncHandler(async (req: Request, res: Response) => {
  const { user } = req.body

  const response = await UserModel.findByIdAndUpdate(
    req.params._id,
    user
  ).exec()

  if (response) res.json({ message: 'User update successful' })
  else throw new APIError('Internal', 500, 'something went wrong')
})

export const updatePassword = asyncHandler(
  async (req: Request, res: Response) => {
    const { _id } = req.params
    const { currentPassword, newPassword } = req.body

    const user = await UserModel.findById({ _id }).exec()
    if (user) {
      const validPassword = await verify(user.password, currentPassword)
      if (user._id.toString() !== req.user._id)
        throw new UnauthorizedError(
          'You are not allowed to other user password'
        )
      if (!validPassword)
        throw new UnauthorizedError('Incorrect current Password ')
      if (currentPassword === newPassword)
        throw new BadRequest(
          'New Password Must be different than current Password'
        )

      const hashedPassword = await hash(newPassword)

      const response = await UserModel.findByIdAndUpdate(req.user._id, {
        password: hashedPassword
      }).exec()

      if (response) res.json({ message: 'Password updated successfully' })
      else throw new InternalError()
    } else throw new UnauthorizedError('User not found')
  }
)

export const purge = asyncHandler(async (req: Request, res: Response) => {
  const { _id } = req.params

  try {
    await UserModel.deleteOne({ _id })
    res.json({ message: 'User deleted successfully' })
  } catch (error) {
    throw new APIError('Error', 500, 'something went wrong')
  }
})

// to do check again
export const indexGuest = asyncHandler(async (req: Request, res: Response) => {
  const guests = await GuestModel.find({ user: req.user._id })
  res.json({ data: guests })
})

export const createGuest = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, number, mac, user, fields } = req.body
  if (email || number) {
    const guest = await GuestModel.findOne({
      $or: [{ email }, { number }]
    }).exec()
    if (guest)
      throw new BadRequest(
        guest.number === number
          ? 'Number already in use'
          : 'Email already in use'
      )

    const GuestRecord = await GuestModel.create({
      name,
      email,
      number,
      mac,
      user,
      fields
    })
    await GuestRecord.save()
    res.json({
      _id: GuestRecord._id.toString(),
      message: 'Guest created successfully'
    })
  } else throw new BadRequest('Either Email or Number is required')
})

export const purgeGuests = asyncHandler(async (req: Request, res: Response) => {
  const { _id } = req.params

  try {
    await GuestModel.deleteOne({ _id })
    res.json({ message: 'Guest deleted successfully' })
  } catch (error) {
    throw new APIError('Error', 500, 'something went wrong')
  }
})

import { Request, Response } from 'express'
import crypto from 'crypto'
import Twilio from 'twilio'
import asyncHandler from 'express-async-handler'
import { isProd, twilioConfig } from '@config'
import { BadRequest, InternalError } from '@errors'

const twilioClient = Twilio(twilioConfig.accountSid, twilioConfig.authToken)

export const sendOTP = asyncHandler(async (req: Request, res: Response) => {
  const { number } = req.body,
    otp = Math.floor(100000 + Math.random() * 900000),
    ttl = 2 * 60 * 1000,
    expires = Date.now() + ttl,
    data = `${number}.${otp}.${expires}`,
    hash = crypto
      .createHmac('sha256', twilioConfig.smsKey)
      .update(data)
      .digest('hex'),
    fullHash = `${hash}.${expires}`

  try {
    if (isProd) {
      const message = await twilioClient.messages.create({
        body: `Your OTP for HelloWare Portal is ${otp}`,
        from: twilioConfig.phoneNumber,
        to: number
      })
      // console.log(message)
      res.status(200).send({ hash: fullHash })
    } else res.status(200).send({ hash: fullHash, otp })
  } catch (e) {
    throw new InternalError()
  }
})

export const verifyOTP = asyncHandler(async (req: Request, res: Response) => {
  const { number, hash, otp } = req.body,
    [hashValue, expires] = hash.split('.')

  if (parseInt(expires) < Date.now()) throw new BadRequest('OTP Expired')

  const data = `${number}.${otp}.${expires}`
  const newCalculatedHash = crypto
    .createHmac('sha256', twilioConfig.smsKey)
    .update(data)
    .digest('hex')

  // try {
  if (newCalculatedHash !== hashValue) throw new BadRequest('Incorrect OTP')
  // const accessToken = jwt.sign({ data: phone }, config.jwt.AUTH_TOKEN, { expiresIn: '30s' });
  // const refreshToken = jwt.sign({ data: phone }, config.jwt.REFRESH_TOKEN, { expiresIn: '1y' });
  // refreshTokens.push(refreshToken);
  res
    .status(202)
    // .cookie('accessToken', accessToken, {
    //   expires: new Date(new Date().getTime() + 30 * 1000),
    //   sameSite: 'strict',
    //   httpOnly: true
    // })
    // .cookie('refreshToken', refreshToken, {
    //   expires: new Date(new Date().getTime() + 31557600000),
    //   sameSite: 'strict',
    //   httpOnly: true
    // })
    // .cookie('authSession', true, {
    //   expires: new Date(new Date().getTime() + 30 * 1000),
    //   sameSite: 'strict'
    // })
    // .cookie('refreshTokenID', true, {
    //   expires: new Date(new Date().getTime() + 31557600000),
    //   sameSite: 'strict'
    // })
    .send({ msg: 'Device verified' })
  // } catch (e) {
  //   console.log(e)
  //   throw new InternalError()
  // }
})

import { NextFunction, Request, Response } from 'express'
import { isCelebrateError } from 'celebrate'
import { APIError } from '@errors'
import { error as sendError } from '../utils/response'

export const ErrorHandler = (
  error: Error,
  request: Request,
  response: Response,
  next: NextFunction
) => {
  // @TODO - joi error handling
  // if (!email || !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email))
  //   res.json({ success: false, message: 'Please enter valid email' })
  // if (!password)
  //   res.json({ success: false, message: 'Please enter valid password' })
  // console.log(error)
  if (error instanceof APIError) {
    return sendError(response, error.HttpStatusCode, error.getDataObject())
  } else if (isCelebrateError(error)) {
    return sendError(response, 400, {
      code: 'Bad Request',
      HttpStatusCode: 400,
      message: error.message
    })
  }
  sendError(response, 500, {
    code: 'UNKNOWN_ERROR',
    HttpStatusCode: 500,
    message: 'something went wrong! Try again later'
  })
  next()
}

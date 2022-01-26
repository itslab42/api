import { NextFunction, Request, Response } from 'express'
import { isCelebrateError } from 'celebrate'
import { APIError } from '../errors/APIError'
import { error as sendError } from '../utils/response'

export const ErrorHandler = (
  error: Error,
  request: Request,
  response: Response,
  next: NextFunction
) => {
  if (error instanceof APIError) {
    console.log(error)
    return sendError(response, error.HttpStatusCode, error.getDataObject())
  } else if (isCelebrateError(error)) {
    return sendError(response, 403, {
      code: 'Forbidden',
      HttpStatusCode: 403,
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

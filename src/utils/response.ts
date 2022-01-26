import { Response } from 'express'
import { APIErrorObject } from '@typings/interface'

export const error = (
  response: Response,
  status: number,
  payload: APIErrorObject
): void => {
  response.status(status).json({
    response: 'error',
    error: payload
  })
}

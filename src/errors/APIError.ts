import { BaseError } from './BaseError'
import { HttpStatusCode } from '@typings/enum'
import { APIErrorObject } from '@typings/interface'

export class APIError extends BaseError {
  public readonly HttpStatusCode: HttpStatusCode

  constructor(code: string, HttpStatusCode: HttpStatusCode, message: string) {
    super(code, message)
    this.HttpStatusCode = HttpStatusCode
  }

  public getDataObject(): APIErrorObject {
    return {
      code: this.code,
      HttpStatusCode: this.HttpStatusCode,
      message: this.message
    }
  }
}

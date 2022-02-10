import { APIError } from './APIError'

export class BadRequest extends APIError {
  public readonly message: string

  constructor(message: string) {
    super('BadRequest', 400, message)
    this.message = message
  }
}

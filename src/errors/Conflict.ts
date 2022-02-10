import { APIError } from './APIError'

export class Conflict extends APIError {
  public readonly message: string

  constructor(message: string) {
    super('Conflict', 409, message)

    this.message = message
  }
}

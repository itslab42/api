import { APIError } from './APIError'

export class UnauthorizedError extends APIError {
  public readonly message: string

  constructor(message: string) {
    super('Unauthorized', 401, message)
    this.message = message
  }
}

import { APIError } from './APIError'

export class InternalError extends APIError {
  public readonly message: string

  constructor(message?: string) {
    super('InternalError', 500, message ?? 'Internal Server Error')
    this.message = message ?? 'Internal Server Error'
  }
}

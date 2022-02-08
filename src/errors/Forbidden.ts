import { APIError } from './APIError'

export class Forbidden extends APIError {
  constructor() {
    super('Forbidden', 403, 'Forbidden')
  }
}

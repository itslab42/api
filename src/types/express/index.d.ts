import { Types } from 'mongoose'

declare module 'express-serve-static-core' {
  interface Request {
    user: userRecord
  }
}

interface userRecord {
  _id: Types.ObjectId
  username: string
  role: string
  status: number
  email: string
}

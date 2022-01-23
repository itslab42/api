import mongoose, { Mongoose } from 'mongoose'
import { DatabaseConfig } from '@typings/interface'

export class Database {
  private config

  public constructor(databaseConfig: DatabaseConfig) {
    this.config = databaseConfig
  }

  async connect(): Promise<Mongoose> {
    return mongoose.connect(this.config.URL)
  }
}

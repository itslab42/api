import 'dotenv/config'
import { ColorCode } from '@typings/enum'
import { AppConfig, DatabaseConfig } from '@typings/interface'

export const isProd: boolean =
  process.env.NODE_ENV?.toLowerCase() === 'production'

export const apiRoot: string =
  process.env.API_ROOT ?? 'https://api.arpitpatidar.com'

export const appConfig: AppConfig = {
  port: process.env.PORT ? Number(process.env.PORT) : 3000,
  loggerColors: {
    warn: ColorCode.Yellow,
    info: ColorCode.Green,
    error: ColorCode.Red,
    reset: ColorCode.Reset,
    debug: isProd ? '' : ColorCode.Blue
  }
}

export const databaseConfig: DatabaseConfig = {
  URL: process.env.MONGO_URL ?? 'mongodb://localhost:27017/helloware'
}

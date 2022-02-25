import 'dotenv/config'
import { ColorCode } from '@typings/enum'
import { AppConfig, ArgonOptions, DatabaseConfig } from '@typings/interface'
import { CorsOptions } from 'cors'

export const isProd: boolean =
  process.env.NODE_ENV?.toLowerCase() === 'production'

export const apiRoot: string = isProd
  ? `https://${process.env.API_HOST}`
  : `http://${process.env.API_HOST}:${process.env.PORT}`

export const corsOptions: CorsOptions = {
  origin: isProd
    ? [
        'https://console.arpitpatidar.com',
        'https://dash.arpitpatidar.com',
        'https://auth.arpitpatidar.com'
      ]
    : 'http://localhost:3000',
  methods: ['GET', 'POST', 'DELETE', 'PUT']
}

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

export const argonOptions: ArgonOptions = {
  parallelism: 2
}

export const jwtSecret = 'Eop~dA-FI>[L673'

export const databaseConfig: DatabaseConfig = {
  URL: process.env.MONGO_URL ?? 'mongodb://localhost:27017/helloware'
}

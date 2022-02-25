import { LoggerColors } from '@typings/interface/logger'
import { HttpStatusCode } from '@typings/enum'

interface ErrorObject {
  code: string
  message: string
}

export interface AppConfig {
  port: number
  loggerColors: LoggerColors
}

export interface DatabaseConfig {
  URL: string
}

export interface ArgonOptions {
  parallelism: number
}

export interface APIErrorObject extends ErrorObject {
  HttpStatusCode: HttpStatusCode
  path?: string
  method?: string
  requestCode?: string
}

export interface TwilioConfig {
  accountSid: string
  authToken: string
  smsKey: string
  phoneNumber: string
}

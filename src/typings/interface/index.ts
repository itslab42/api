import { LoggerColors } from '@typings/interface/logger'

export interface AppConfig {
  port: number
  loggerColors: LoggerColors
}

export interface DatabaseConfig {
  URL: string
}

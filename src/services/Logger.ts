import { format } from 'date-fns'
import { LogLevel } from '@typings/index'
import { LoggerColors } from '@typings/interface/logger'

export class Logger {
  public readonly colors: LoggerColors

  public constructor(colors: LoggerColors, private readonly isProd: boolean) {
    this.colors = colors
  }

  public info(...messages: string[]): void {
    this.log(messages, 'info')
  }

  public debug(...messages: string[]): void {
    this.log(messages, 'debug')
  }

  public error(...messages: string[]): void {
    this.log(messages, 'error')
  }

  public warn(...messages: string[]): void {
    this.log(messages, 'warn')
  }

  private log(messages: string[], level: LogLevel): void {
    if (this.isProd && level === 'debug') return

    const messageArray = messages
      .map((x) => String(x))
      .join(' ')
      .split('\n')
    let logCount = 0
    messageArray.forEach((message) => {
      if (message !== '') {
        console[level](
          `${this.colors[level]}[${format(
            Date.now(),
            'yyyy-MM-dd HH:mm:ss'
          )}] [${level}]: ${message} ${this.colors.reset}`
        )
      } else
        logCount < messageArray.length && (console.log(message), logCount++)
    })
  }
}

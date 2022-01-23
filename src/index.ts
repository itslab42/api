import Server from './server'
import { NoStackError } from './utils'

const app = new Server()

process.on('exit', (code) => {
  app.logger.info(`Nodejs Process exited with code ${code}`)
})
process.on('uncaughtException', (err) => {
  app.logger.error(`UNCAUGHT_EXCEPTION: ${err}`)
  app.logger.warn('Uncaught Exception detected, trying to restart...')
  process.exit(1)
})
process.on('unhandledRejection', (reason) => {
  app.logger.error(
    `UNHANDLED_REJECTION: ${
      (reason as Error).stack ? reason : new NoStackError(reason as string)
    }`
  )
})
process.on('warning', app.logger.warn)

app.start().catch((err) => app.logger.error(`PROMISE_ERR: ${err}`))

import express, { Application, json, urlencoded } from 'express'
import cors from 'cors'
import { appConfig, corsOptions, databaseConfig, isProd } from '@config'
import { AppConfig } from '@typings/interface'
import routes from './routes'
import { Logger, Database } from './services'
import { ErrorHandler } from './middlewares/ErrorHandler'

export default class Server {
  private readonly app: Application
  private readonly config: AppConfig
  private readonly database: Database
  public readonly logger

  public constructor() {
    this.app = express()
    this.database = new Database(databaseConfig)
    this.config = appConfig
    this.logger = new Logger(this.config.loggerColors, isProd)
  }

  private async setup(): Promise<void> {
    await this.database
      .connect()
      .then(() => this.logger.info('DB loaded and connected!'))
    this.app.use(json())
    this.app.use(urlencoded({ extended: true }))
    this.app.use(cors(corsOptions))
    this.app.use('/', routes)
    this.app.use(ErrorHandler)
  }

  public async start(): Promise<void> {
    await this.setup()
    this.app.listen(this.config.port, () => {
      this.logger.info(`API is serving at port: ${this.config.port}`)
    })
  }
}

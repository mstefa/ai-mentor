import dotenv from 'dotenv';

import { Logger } from '../infrastructure/logger/Logger';

dotenv.config();

interface AppConfigInterface {
  app: {
    name: string;
    env: string;
  };
  server: {
    port: number;
    host?: string;
  };
  db: {
    host: string;
    user: string;
    pass: string;
  };
  openai: {
    apiKey: string;
    model: string;
  };
}

class AppConfig implements AppConfigInterface {
  private _app!: AppConfigInterface['app'];
  private _server!: AppConfigInterface['server'];
  private _db!: AppConfigInterface['db'];
  private _openai!: AppConfigInterface['openai'];

  constructor() {
    this.validateEnvironmentVariables();
    this.initializeConfig();
    this.logConfiguration();
  }

  get app(): AppConfigInterface['app'] {
    return this._app;
  }

  get server(): AppConfigInterface['server'] {
    return this._server;
  }

  get db(): AppConfigInterface['db'] {
    return this._db;
  }

  get openai(): AppConfigInterface['openai'] {
    return this._openai;
  }

  private initializeConfig(): void {
    this.initializeAppConfig();
    this.initializeServerConfig();
    this.initializeDatabaseConfig();
    this.initializeOpenAIConfig();
  }

  private initializeAppConfig(): void {
    this._app = {
      name: 'mentor-ai-api',
      env: process.env.NODE_ENV || 'prod'
    };
  }

  private initializeServerConfig(): void {
    this._server = {
      port: parseInt(process.env.SERVER_PORT || '3000'),
      host: process.env.SERVER_HOST
    };
  }

  private initializeDatabaseConfig(): void {
    this._db = {
      host: process.env.BD_HOST || 'mongodb://0.0.0.0:27017',
      user: process.env.BD_USER || '',
      pass: process.env.BD_PWD || ''
    };
  }

  private initializeOpenAIConfig(): void {
    this._openai = {
      apiKey: process.env.OPENAI_API_KEY || '',
      model: process.env.OPENAI_MODEL || 'gpt-4-0125-mini'
    };
  }

  private validateEnvironmentVariables(): void {
    const requiredEnvVars = [
      'OPENAI_API_KEY',
      'NODE_ENV',
    ];

    const missingEnvVars = requiredEnvVars.filter(varName => !process.env[varName]);

    if (missingEnvVars.length > 0) {
      throw new Error(
        `Missing required environment variables: ${missingEnvVars.join(', ')}`
      );
    }
  }

  private logConfiguration(): void {
    Logger.info(JSON.stringify({
      NODE_ENV: this._app.env,
      SERVER_PORT: this._server.port,
      SERVER_HOST: this._server.host,
      BD_HOST: this._db.host,
      BD_USER: this._db.user ? '***' : '',
      BD_PWD: this._db.pass ? '***' : '',
      OPENAI_API_KEY: this._openai.apiKey ? '***' : '',
      OPENAI_MODEL: this._openai.model
    }, null, 2));
  }
}

const config = new AppConfig();
export { AppConfig, config };

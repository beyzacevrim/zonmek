import winston from 'winston';
import { env } from './env.js';

export const logger = winston.createLogger({
  level: env.isTest ? 'error' : env.LOG_LEVEL,
  format: env.isProd
    ? winston.format.combine(winston.format.timestamp(), winston.format.json())
    : winston.format.combine(winston.format.colorize(), winston.format.simple()),
  transports: [new winston.transports.Console()],
});

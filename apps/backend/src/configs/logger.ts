import pino from 'pino';

const isDev = process.env.NODE_ENV === 'development';

const pinoConfig: pino.LoggerOptions = {
  level: isDev ? 'debug' : 'info',
  transport: isDev
    ? {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'SYS:standard',
          ignore: 'pid,hostname',
          singleLine: true,
        },
      }
    : undefined,
  timestamp: pino.stdTimeFunctions.isoTime,
};

export const logger = pino(pinoConfig);
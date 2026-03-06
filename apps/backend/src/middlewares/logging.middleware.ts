import type { Elysia } from 'elysia';
import { logger } from '@/configs/logger';

export const loggingMiddleware = (app: Elysia) => {
  return app
    .onRequest(({ request }) => {
      logger.debug(
        { method: request.method, url: request.url },
        'Incoming request',
      );
    })
    .onAfterHandle(({ request, response }) => {
      const status = response instanceof Response ? response.status : 200;
      logger.info(
        { method: request.method, url: request.url, status },
        'Request completed',
      );
    })
    .onError(({ error, request }) => {
      if ('message' in error && 'stack' in error) {
        logger.error(
          {
            method: request.method,
            url: request.url,
            error: error.message,
            stack: error.stack,
          },
          'Request error',
        );
      } else {
        logger.error(
          {
            method: request.method,
            url: request.url,
            error: JSON.stringify(error),
          },
          'Request error',
        );
      }
    });
};

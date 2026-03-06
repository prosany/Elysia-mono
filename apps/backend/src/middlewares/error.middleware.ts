import { logger } from '@/configs/logger';
import type { Elysia } from 'elysia';
import { commonErrorSchema } from '@elysia/types';

export const setupErrorHandling = (app: Elysia) => {
  return app
    .model({
      error: commonErrorSchema,
    })
    .onError(({ code, error }) => {
      const codeString = String(code);
      logger.error({ code: codeString, error }, 'Request error');

      const errorMap: Record<string, { statusCode: number; message: string }> =
        {
          INTERNAL_SERVER_ERROR: {
            statusCode: 500,
            message: 'Internal server error',
          },
          NOT_FOUND: {
            statusCode: 404,
            message: 'Route not found',
          },
          VALIDATION: {
            statusCode: 400,
            message: 'Validation failed',
          },
          PARSE: {
            statusCode: 400,
            message: 'Parse error',
          },
        };

      const errorConfig = errorMap[codeString] ?? {
        statusCode: 500,
        message: 'An unexpected error occurred',
      };

      return {
        statusCode: errorConfig.statusCode,
        error: codeString,
        message: errorConfig.message,
      };
    });
};

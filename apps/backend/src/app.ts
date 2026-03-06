import { Elysia } from 'elysia';
import { cors } from '@elysiajs/cors';
import { generalRoute } from '@/routes/general.route';
import { loggingMiddleware } from '@/middlewares/logging.middleware';
import { setupErrorHandling } from '@/middlewares/error.middleware';

export const app = new Elysia()
  .use(cors())
  .use(loggingMiddleware)
  .use(setupErrorHandling)
  .use(generalRoute);

export type App = typeof app;

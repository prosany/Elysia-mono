import type { Elysia } from 'elysia';

export const generalRoute = (app: Elysia) => {
  return app.get("/", () => {
    return "Hello, World!";
  });
};

export type GeneralRoute = typeof generalRoute;
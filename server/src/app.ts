import cors from 'cors';
import express, { type ErrorRequestHandler, type Express } from 'express';
import { rateLimit } from 'express-rate-limit';
import { createAuthRouter, type StreamClient } from './auth/authRouter.ts';
import type { UserStore } from './users/userStore.ts';

type Options = { streamClient: StreamClient; userStore: UserStore; clientOrigin: string };

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_REQUESTS = 20;

function isBadRequest(error: unknown): boolean {
  if (typeof error !== 'object' || error === null || !('status' in error)) return false;
  return typeof error.status === 'number' && error.status >= 400 && error.status < 500 && 'expose' in error;
}

// Express recognises an error handler by its four parameters.
const handleError: ErrorRequestHandler = (error: unknown, _request, response, _next) => {
  if (isBadRequest(error)) {
    response.status(400).json({ message: 'The request is not valid.' });
    return;
  }
  // Only the message: the full Stream error can hold the credentials of the request.
  console.error(error instanceof Error ? error.message : 'Unknown error');
  response.status(500).json({ message: 'Something went wrong. Try again later.' });
};

export function createApp({ streamClient, userStore, clientOrigin }: Options): Express {
  const app = express();
  app.disable('x-powered-by');
  app.use(cors({ origin: clientOrigin }));
  app.use(express.json({ limit: '10kb' }));
  // Slows down password guessing.
  app.use(
    '/auth',
    rateLimit({
      windowMs: RATE_LIMIT_WINDOW_MS,
      limit: RATE_LIMIT_REQUESTS,
      standardHeaders: true,
      legacyHeaders: false,
      message: { message: 'Too many attempts. Try again in a few minutes.' },
    }),
    createAuthRouter({ streamClient, userStore }),
  );
  app.use(handleError);
  return app;
}

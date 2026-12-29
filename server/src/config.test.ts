import { expect, it } from 'vitest';
import { readConfig } from './config.ts';

it('uses the defaults for empty optional values', () => {
  expect(readConfig({ STREAM_API_KEY: 'key', STREAM_API_SECRET: 'secret', PORT: '' })).toMatchObject({
    port: 5000,
    clientOrigin: 'http://localhost:5173',
  });
});

it('names the variable that is missing', () => {
  expect(() => readConfig({ STREAM_API_KEY: 'key' })).toThrow('STREAM_API_SECRET is missing');
});

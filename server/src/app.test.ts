import { StreamClient } from '@stream-io/node-sdk';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from './app.ts';
import { createUserStore, type UserStore } from './users/userStore.ts';

const CLIENT_ORIGIN = 'http://localhost:5173';
const ALEX = { username: 'alex', password: 'made-up-password', fullName: 'Alex Example', phoneNumber: '555 0100' };

// Tokens are signed locally by the real client; only the call to Stream is replaced.
const streamClient = new StreamClient('test-key', 'test-secret');
const upsertUsers = vi.spyOn(streamClient, 'upsertUsers');

let userStore: UserStore;
let app: ReturnType<typeof createApp>;

const post = (path: string, body: object) => request(app).post(`/auth/${path}`).send(body);

function readToken(token: string) {
  return JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString()) as { user_id: string; exp: number };
}

beforeEach(() => {
  upsertUsers.mockReset().mockResolvedValue({} as Awaited<ReturnType<StreamClient['upsertUsers']>>);
  vi.spyOn(console, 'error').mockImplementation(() => undefined);
  userStore = createUserStore(':memory:');
  app = createApp({ streamClient, userStore, clientOrigin: CLIENT_ORIGIN });
});

describe('sign up', () => {
  it('returns a session without the password hash or personal data', async () => {
    const response = await post('signup', ALEX);
    const session = response.body as { userId: string; token: string };

    expect(response.status).toBe(201);
    expect(Object.keys(session).sort()).toEqual(['token', 'userId', 'username']);
    expect(readToken(session.token).user_id).toBe(session.userId);
    expect(readToken(session.token).exp).toBeGreaterThan(Date.now() / 1000);
  });

  it('sends only the id and the username to Stream', async () => {
    const response = await post('signup', ALEX);
    const { userId } = response.body as { userId: string };

    expect(upsertUsers).toHaveBeenCalledExactlyOnceWith([{ id: userId, name: 'alex' }]);
  });

  it('stores a hash instead of the password', async () => {
    await post('signup', ALEX);

    expect(userStore.findByUsername('alex')?.passwordHash).toMatch(/^\$2b\$12\$/);
  });

  it('rejects a username that is taken, in any case', async () => {
    await post('signup', ALEX);
    const response = await post('signup', { ...ALEX, username: 'ALEX' });

    expect(response.status).toBe(409);
    expect(upsertUsers).toHaveBeenCalledOnce();
  });

  it.each([
    ['a short username', { username: 'al' }],
    ['a username that is not text', { username: { $ne: '' } }],
    ['a short password', { password: 'short' }],
    ['a password longer than bcrypt reads', { password: 'a'.repeat(73) }],
    ['a missing full name', { fullName: ' ' }],
    ['a phone number with letters', { phoneNumber: 'call me' }],
  ])('rejects %s', async (_name, change) => {
    const response = await post('signup', { ...ALEX, ...change });

    expect(response.status).toBe(400);
    expect(upsertUsers).not.toHaveBeenCalled();
  });

  it('frees the username and hides the reason when Stream fails', async () => {
    upsertUsers.mockRejectedValueOnce(new Error('private detail'));
    const failed = await post('signup', ALEX);

    expect(failed.status).toBe(500);
    expect(failed.text).not.toContain('private detail');
    expect((await post('signup', ALEX)).status).toBe(201);
  });
});

describe('log in', () => {
  it('returns the session of the same user', async () => {
    const signUp = await post('signup', ALEX);
    const response = await post('login', { username: 'Alex', password: ALEX.password });

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ userId: (signUp.body as { userId: string }).userId, username: 'alex' });
    expect(response.text).not.toContain('$2b$');
  });

  it('gives the same answer for a wrong password and an unknown user', async () => {
    await post('signup', ALEX);
    const wrongPassword = await post('login', { username: 'alex', password: 'not the password' });
    const unknownUser = await post('login', { username: 'robin', password: 'not the password' });

    expect(wrongPassword.status).toBe(401);
    expect(unknownUser.status).toBe(401);
    expect(unknownUser.body).toEqual(wrongPassword.body);
  });

  it('rejects a query object instead of a username', async () => {
    expect((await post('login', { username: { $ne: '' }, password: 'anything' })).status).toBe(400);
  });
});

describe('every request', () => {
  it('answers broken JSON with a clear error', async () => {
    const response = await request(app).post('/auth/login').type('json').send('{');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ message: 'The request is not valid.' });
  });

  it('allows only the client origin', async () => {
    const response = await request(app).options('/auth/login').set('Origin', 'https://example.com');

    expect(response.headers['access-control-allow-origin']).toBe(CLIENT_ORIGIN);
  });

  it('stops after too many attempts', async () => {
    for (let attempt = 0; attempt < 20; attempt += 1) await post('login', {});

    expect((await post('login', {})).status).toBe(429);
  });
});

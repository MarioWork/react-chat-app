import { randomUUID } from 'node:crypto';
import type { StreamClient as FullStreamClient } from '@stream-io/node-sdk';
import bcrypt from 'bcrypt';
import { Router } from 'express';
import type { UserStore } from '../users/userStore.ts';
import { parseCredentials, parseSignUpDetails } from './validationUtils.ts';

export type StreamClient = Pick<FullStreamClient, 'generateUserToken' | 'upsertUsers'>;

type Options = { streamClient: StreamClient; userStore: UserStore };
type Account = { id: string; username: string };

const HASH_ROUNDS = 12;
const TOKEN_LIFETIME_SECONDS = 7 * 24 * 60 * 60;

export function createAuthRouter({ streamClient, userStore }: Options): Router {
  const router = Router();
  // Compared when the user does not exist, so both failures take the same time.
  const unknownUserHash = bcrypt.hash(randomUUID(), HASH_ROUNDS);

  // The only account data that ever leaves the server.
  function createSession({ id, username }: Account) {
    const token = streamClient.generateUserToken({ user_id: id, validity_in_seconds: TOKEN_LIFETIME_SECONDS });
    return { userId: id, username, token };
  }

  router.post('/signup', async (request, response) => {
    const details = parseSignUpDetails(request.body);
    if (!details.success) {
      response.status(400).json({ message: details.error });
      return;
    }

    const { username, password, fullName, phoneNumber } = details.data;
    const id = randomUUID();
    const passwordHash = await bcrypt.hash(password, HASH_ROUNDS);

    if (!userStore.add({ id, username, fullName, phoneNumber, passwordHash })) {
      response.status(409).json({ message: 'This username is already taken.' });
      return;
    }

    try {
      await streamClient.upsertUsers([{ id, name: username }]);
    } catch (error) {
      // Without its chat user the account is useless and would block the username.
      userStore.remove(id);
      throw error;
    }

    response.status(201).json(createSession({ id, username }));
  });

  router.post('/login', async (request, response) => {
    const credentials = parseCredentials(request.body);
    if (!credentials.success) {
      response.status(400).json({ message: credentials.error });
      return;
    }

    const user = userStore.findByUsername(credentials.data.username);
    const isMatch = await bcrypt.compare(credentials.data.password, user?.passwordHash ?? (await unknownUserHash));

    if (!user || !isMatch) {
      response.status(401).json({ message: 'Wrong username or password.' });
      return;
    }

    response.json(createSession(user));
  });

  return router;
}

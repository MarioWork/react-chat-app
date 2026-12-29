import { StreamChat } from 'stream-chat';
import { renderWithTheme, screen } from '@test-utils';
import { createStreamBackend } from './streamBackend';

const SESSION = { userId: 'user-1', username: 'alex', token: 'token-1' };
const SIGN_UP = { username: 'alex', password: 'made-up-password', fullName: 'Alex Example', phoneNumber: '' };

const answer = (status: number, body: object) => vi.fn().mockResolvedValue(Response.json(body, { status }));

// The real client, never connected: each test replaces the calls that would use the network.
function createBackend() {
  const client = new StreamChat('test-key');
  client._setUser({ id: SESSION.userId });
  const connectUser = vi.spyOn(client, 'connectUser').mockResolvedValue(undefined);
  return { client, connectUser, backend: createStreamBackend(client) };
}

beforeEach(() => localStorage.clear());
afterEach(() => vi.unstubAllGlobals());

it('keeps only the session after signing up', async () => {
  vi.stubGlobal('fetch', answer(201, { ...SESSION, hashedPassword: 'must not be stored' }));
  const { backend } = createBackend();

  expect(await backend.signUp(SIGN_UP)).toEqual({ success: true, data: SESSION });
  expect(backend.getSavedSession()).toEqual(SESSION);
});

it('returns the message of the server when logging in fails', async () => {
  vi.stubGlobal('fetch', answer(401, { message: 'Wrong username or password.' }));
  const { backend } = createBackend();

  expect(await backend.logIn(SIGN_UP)).toEqual({ success: false, error: 'Wrong username or password.' });
  expect(backend.getSavedSession()).toBeNull();
});

it('explains when the server cannot be reached', async () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

  expect(await createBackend().backend.logIn(SIGN_UP)).toMatchObject({ success: false });
});

it('opens one connection for several callers, and a new one after a failure', async () => {
  const { backend, connectUser } = createBackend();
  connectUser.mockRejectedValueOnce(new Error('offline'));

  await expect(backend.connect(SESSION)).rejects.toThrow('offline');
  await Promise.all([backend.connect(SESSION), backend.connect(SESSION)]);
  expect(connectUser).toHaveBeenCalledTimes(2);
  expect(connectUser).toHaveBeenLastCalledWith({ id: 'user-1', name: 'alex' }, 'token-1');
});

it('turns a Stream channel into the model of the app', async () => {
  const { backend, client } = createBackend();
  const channel = client.channel('messaging', 'hike', { custom: { name: 'weekend hike' } });
  vi.spyOn(client, 'queryChannelsAndHydrate').mockResolvedValue([channel]);

  expect(await backend.getChannels()).toEqual([
    { id: 'hike', name: 'weekend hike', image: '', ownerId: '', memberCount: 0 },
  ]);
});

it('renders the Stream message box for a channel', async () => {
  const { backend, client } = createBackend();
  const channel = client.channel('messaging', 'hike', { custom: { name: 'weekend hike' } });
  channel.initialized = true;
  renderWithTheme(<backend.MessagePane channelId="hike" />);

  expect(await screen.findByRole('textbox')).toBeInTheDocument();
});

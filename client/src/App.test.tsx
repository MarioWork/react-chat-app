import type { ChatBackend } from '@backend';
import { createDemoBackend } from '@backend/demo/demoBackend';
import { renderWithTheme, screen, userEvent, within } from '@test-utils';
import App from './App';

const renderApp = (changes: Partial<ChatBackend> = {}) =>
  renderWithTheme(<App backend={{ ...createDemoBackend(), ...changes }} />);

describe('channels', () => {
  it('opens the first channel and switches to another', async () => {
    renderApp();

    expect(await screen.findByRole('heading', { name: 'Weekend hike' })).toBeInTheDocument();
    expect(screen.getByText('3 members')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'book club' }));
    expect(screen.getByRole('heading', { name: 'Book club' })).toBeInTheDocument();
  });

  it('creates a channel and opens it', async () => {
    renderApp();
    await userEvent.click(await screen.findByRole('button', { name: 'Create channel' }));
    await userEvent.type(screen.getByLabelText('Channel name'), 'recipes');
    await userEvent.click(screen.getByRole('button', { name: 'Create' }));

    expect(await screen.findByRole('heading', { name: 'Recipes' })).toBeInTheDocument();
    expect(screen.getByText('1 member')).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('asks for a name before creating a channel', async () => {
    renderApp();
    await userEvent.click(await screen.findByRole('button', { name: 'Create channel' }));
    await userEvent.type(screen.getByLabelText('Channel name'), '   ');
    await userEvent.click(screen.getByRole('button', { name: 'Create' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Enter a name for the channel.');
  });

  it('offers a new try when the channels do not load', async () => {
    const backend = createDemoBackend();
    const connect = vi.fn(backend.connect).mockRejectedValueOnce(new Error('offline'));
    renderWithTheme(<App backend={{ ...backend, connect }} />);

    await userEvent.click(await screen.findByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('heading', { name: 'Weekend hike' })).toBeInTheDocument();
  });
});

describe('members', () => {
  const openMembers = async () =>
    userEvent.click(await screen.findByRole('button', { name: 'Members of weekend hike' }));

  it('finds a person, adds them and updates the counter', async () => {
    renderApp();
    await openMembers();
    await userEvent.type(screen.getByLabelText('Find people to add'), 'jam');
    await userEvent.click(await screen.findByRole('button', { name: 'Add Jamie' }));

    expect(await screen.findByRole('button', { name: 'Remove Jamie' })).toBeInTheDocument();
    expect(await screen.findByText('4 members')).toBeInTheDocument();
  });

  it('does not let the owner remove themselves', async () => {
    renderApp();
    await openMembers();

    expect(await screen.findByText('Admin')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Remove Alex' })).not.toBeInTheDocument();
  });

  it('keeps the person in the list when removing them fails', async () => {
    renderApp({ removeMember: () => Promise.resolve({ success: false, error: 'Could not remove this person.' }) });
    await openMembers();
    await userEvent.click(await screen.findByRole('button', { name: 'Remove Robin' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Could not remove this person.');
    expect(screen.getByRole('button', { name: 'Remove Robin' })).toBeInTheDocument();
  });

  it('is offered only in channels the user owns', async () => {
    renderApp();
    await userEvent.click(await screen.findByRole('button', { name: 'book club' }));

    expect(screen.queryByRole('button', { name: /^Members of/ })).not.toBeInTheDocument();
  });
});

describe('account', () => {
  it('logs out and shows why logging in failed', async () => {
    renderApp({ logIn: () => Promise.resolve({ success: false, error: 'Wrong username or password.' }) });
    await userEvent.click(await screen.findByRole('button', { name: 'Log out' }));
    await userEvent.click(screen.getByRole('button', { name: 'I already have an account' }));
    await userEvent.type(screen.getByLabelText('Username'), 'alex');
    await userEvent.type(screen.getByLabelText('Password'), 'made-up');
    await userEvent.click(screen.getByRole('button', { name: 'Log in' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Wrong username or password.');
  });

  it('signs up a new person, who starts without channels', async () => {
    renderApp();
    await userEvent.click(await screen.findByRole('button', { name: 'Log out' }));
    await userEvent.type(screen.getByLabelText('Username'), 'Taylor');
    await userEvent.type(screen.getByLabelText('Password'), 'made-up');
    await userEvent.type(screen.getByLabelText('Full name'), 'Taylor Example');
    await userEvent.click(screen.getByRole('button', { name: 'Sign up' }));

    expect(await screen.findByText(/You have no channels yet/)).toBeInTheDocument();
  });
});

it('sends a message in the demo', async () => {
  renderApp();
  await userEvent.type(await screen.findByLabelText('Message'), 'See you there!');
  await userEvent.click(screen.getByRole('button', { name: 'Send' }));

  expect(within(screen.getByRole('list', { name: 'Messages' })).getByText('See you there!')).toBeInTheDocument();
});

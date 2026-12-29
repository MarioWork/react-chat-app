import { nanoid } from 'nanoid';
import type { Channel as StreamChannel, StreamChat } from 'stream-chat';
import type { Channel, ChatUser } from '@app-types/models';
import type { ChatBackend, MessagePaneProps, Result } from '../chatBackend.type';
import { authenticate, clearSession, readSession } from './authApi';
import StreamMessagePane from './StreamMessagePane';

const CHANNEL_TYPE = 'messaging';
const CHANNEL_EVENTS = [
  'notification.added_to_channel',
  'notification.removed_from_channel',
  'member.added',
  'member.removed',
] as const;

const toUser = ({ id, name }: { id: string; name?: string }): ChatUser => ({ id, name: name || id });

const toChannel = ({ id, data }: StreamChannel): Channel => ({
  id: id ?? '',
  name: data?.custom?.name || 'Unnamed channel',
  image: data?.custom?.image ?? '',
  ownerId: data?.created_by?.id ?? '',
  memberCount: data?.member_count ?? 0,
});

async function toResult<Data>(request: Promise<Data>, error: string): Promise<Result<Data>> {
  try {
    return { success: true, data: await request };
  } catch {
    return { success: false, error };
  }
}

export function createStreamBackend(client: StreamChat): ChatBackend {
  let connection: Promise<unknown> | null = null;

  const getChannel = (channelId: string) => client.channel(CHANNEL_TYPE, channelId);

  async function changeMembers(change: Promise<unknown>, error: string): Promise<Result> {
    const result = await toResult(change, error);
    return result.success ? { success: true, data: undefined } : result;
  }

  function MessagePane({ channelId }: MessagePaneProps) {
    return <StreamMessagePane client={client} channel={getChannel(channelId)} />;
  }

  return {
    notice: null,
    getSavedSession: readSession,
    logIn: (credentials) => authenticate('login', credentials),
    signUp: (details) => authenticate('signup', details),
    logOut: async () => {
      clearSession();
      connection = null;
      await client.disconnectUser();
    },
    // One connection for every caller: React runs effects twice in development.
    connect: async ({ userId, username, token }) => {
      connection ??= client.connectUser({ id: userId, name: username }, token);
      try {
        await connection;
      } catch (error) {
        connection = null;
        throw error;
      }
    },
    onChannelsChange: (listener) => {
      const subscriptions = CHANNEL_EVENTS.map((event) => client.on(event, listener));
      return () => subscriptions.forEach((subscription) => subscription.unsubscribe());
    },
    getChannels: async () => {
      const members = { $in: [client.userId ?? ''] };
      const channels = await client.queryChannelsAndHydrate({ filter_conditions: { type: CHANNEL_TYPE, members } });
      return channels.map(toChannel);
    },
    createChannel: async ({ name, image }) => {
      const id = nanoid();
      const channel = client.channel(CHANNEL_TYPE, id, {
        members: [{ user_id: client.userId ?? '' }],
        custom: { name, ...(image ? { image } : {}) },
      });
      const result = await toResult(channel.watch(), 'Could not create the channel. Try again.');
      return result.success ? { success: true, data: id } : result;
    },
    getMembers: async (channelId) => {
      const { members } = await getChannel(channelId).queryMembers();
      return members.flatMap(({ user }) => (user ? [toUser(user)] : []));
    },
    searchUsers: async (name) => {
      const { users } = await client.queryUsers({
        payload: { filter_conditions: { name: { $autocomplete: name } } },
      });
      return users.map(toUser);
    },
    addMember: (channelId, userId) =>
      changeMembers(getChannel(channelId).addMembers({ members: [userId] }), 'Could not add this person. Try again.'),
    removeMember: (channelId, userId) =>
      changeMembers(
        getChannel(channelId).removeMembers({ members: [userId] }),
        'Could not remove this person. Try again.',
      ),
    MessagePane,
  };
}

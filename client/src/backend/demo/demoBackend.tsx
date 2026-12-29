import { nanoid } from 'nanoid';
import type { ChatUser, Session } from '@app-types/models';
import type { ChatBackend, MessagePaneProps } from '../chatBackend.type';
import DemoMessagePane from './DemoMessagePane';
import { createDemoStore } from './demoStore';

const DONE = { success: true, data: undefined } as const;

const toSession = ({ id, name }: ChatUser): Session => ({ userId: id, username: name, token: '' });

export function createDemoBackend(): ChatBackend {
  const store = createDemoStore();
  // The demo opens already logged in as Alex.
  let currentUser: ChatUser = store.getState().users[0];

  // Any made-up name works. The password is ignored.
  function enter(username: string) {
    const name = username.trim();
    const knownUser = store.getState().users.find((user) => user.name.toLowerCase() === name.toLowerCase());
    const user = knownUser ?? { id: nanoid(), name };
    if (!knownUser) store.update((state) => ({ ...state, users: [...state.users, user] }));
    currentUser = user;
    return Promise.resolve({ success: true, data: toSession(user) } as const);
  }

  function MessagePane({ channelId }: MessagePaneProps) {
    return <DemoMessagePane store={store} channelId={channelId} username={currentUser.name} />;
  }

  return {
    notice: 'This is a demo. Use any made-up details: nothing is sent or stored.',
    getSavedSession: () => toSession(currentUser),
    logIn: ({ username }) => enter(username),
    signUp: ({ username }) => enter(username),
    logOut: () => Promise.resolve(),
    connect: () => Promise.resolve(),
    onChannelsChange: store.subscribe,
    getChannels: () =>
      Promise.resolve(
        store
          .getState()
          .channels.filter(({ memberIds }) => memberIds.includes(currentUser.id))
          .map(({ id, name, image, ownerId, memberIds }) => ({
            id,
            name,
            image,
            ownerId,
            memberCount: memberIds.length,
          })),
      ),
    createChannel: ({ name, image }) => {
      const id = nanoid();
      const channel = { id, name, image, ownerId: currentUser.id, memberIds: [currentUser.id], messages: [] };
      store.update((state) => ({ ...state, channels: [channel, ...state.channels] }));
      return Promise.resolve({ success: true, data: id });
    },
    getMembers: (channelId) => {
      const { channels, users } = store.getState();
      const memberIds = channels.find(({ id }) => id === channelId)?.memberIds ?? [];
      return Promise.resolve(users.filter(({ id }) => memberIds.includes(id)));
    },
    searchUsers: (name) =>
      Promise.resolve(store.getState().users.filter((user) => user.name.toLowerCase().includes(name.toLowerCase()))),
    addMember: (channelId, userId) => {
      store.updateChannel(channelId, (channel) => ({ ...channel, memberIds: [...channel.memberIds, userId] }));
      return Promise.resolve(DONE);
    },
    removeMember: (channelId, userId) => {
      store.updateChannel(channelId, (channel) => ({
        ...channel,
        memberIds: channel.memberIds.filter((id) => id !== userId),
      }));
      return Promise.resolve(DONE);
    },
    MessagePane,
  };
}

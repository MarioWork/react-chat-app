import type { Channel, ChatUser } from '@app-types/models';

export type DemoMessage = { id: string; author: string; text: string };
export type DemoChannel = Omit<Channel, 'memberCount'> & { memberIds: string[]; messages: DemoMessage[] };
export type DemoState = { users: ChatUser[]; channels: DemoChannel[] };

export type DemoStore = {
  getState: () => DemoState;
  update: (change: (state: DemoState) => DemoState) => void;
  updateChannel: (id: string, change: (channel: DemoChannel) => DemoChannel) => void;
  subscribe: (listener: () => void) => () => void;
};

// Everyone here is made up.
const INITIAL_STATE: DemoState = {
  users: [
    { id: 'alex', name: 'Alex' },
    { id: 'robin', name: 'Robin' },
    { id: 'sam', name: 'Sam' },
    { id: 'jamie', name: 'Jamie' },
    { id: 'charlie', name: 'Charlie' },
  ],
  channels: [
    {
      id: 'weekend-hike',
      name: 'weekend hike',
      image: '',
      ownerId: 'alex',
      memberIds: ['alex', 'robin', 'sam'],
      messages: [
        { id: 'hike-1', author: 'Robin', text: 'Is everyone still in for Saturday?' },
        { id: 'hike-2', author: 'Alex', text: 'Yes! I can bring lunch.' },
        { id: 'hike-3', author: 'Sam', text: 'Great. I will bring water and a map.' },
      ],
    },
    {
      id: 'book-club',
      name: 'book club',
      image: '',
      ownerId: 'jamie',
      memberIds: ['jamie', 'alex'],
      messages: [{ id: 'book-1', author: 'Jamie', text: 'Next book: anything under 300 pages, please.' }],
    },
  ],
};

export function createDemoStore(): DemoStore {
  let state = INITIAL_STATE;
  const listeners = new Set<() => void>();

  const update: DemoStore['update'] = (change) => {
    state = change(state);
    listeners.forEach((listener) => listener());
  };

  return {
    getState: () => state,
    update,
    updateChannel: (id, change) =>
      update((current) => ({
        ...current,
        channels: current.channels.map((channel) => (channel.id === id ? change(channel) : channel)),
      })),
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

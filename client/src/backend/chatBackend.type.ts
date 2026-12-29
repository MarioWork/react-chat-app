import type { ComponentType } from 'react';
import type { Channel, ChatUser, Session } from '@app-types/models';

export type Result<Data = undefined> = { success: true; data: Data } | { success: false; error: string };

export type Credentials = { username: string; password: string };
export type SignUpDetails = Credentials & { fullName: string; phoneNumber: string };
export type NewChannel = { name: string; image: string };
export type MessagePaneProps = { channelId: string };

// Everything the pages need from a chat service. There are two: Stream, and a demo that stays in memory.
export type ChatBackend = {
  notice: string | null;
  getSavedSession: () => Session | null;
  logIn: (credentials: Credentials) => Promise<Result<Session>>;
  signUp: (details: SignUpDetails) => Promise<Result<Session>>;
  logOut: () => Promise<void>;
  connect: (session: Session) => Promise<void>;
  onChannelsChange: (listener: () => void) => () => void;
  getChannels: () => Promise<Channel[]>;
  createChannel: (channel: NewChannel) => Promise<Result<string>>;
  getMembers: (channelId: string) => Promise<ChatUser[]>;
  searchUsers: (name: string) => Promise<ChatUser[]>;
  addMember: (channelId: string, userId: string) => Promise<Result>;
  removeMember: (channelId: string, userId: string) => Promise<Result>;
  MessagePane: ComponentType<MessagePaneProps>;
};

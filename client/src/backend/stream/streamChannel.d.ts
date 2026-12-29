import 'stream-chat';

declare module 'stream-chat' {
  // The fields this app adds to a channel.
  interface CustomChannelData {
    name?: string;
    image?: string;
  }
}

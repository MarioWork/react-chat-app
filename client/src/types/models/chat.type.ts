export interface Session {
  userId: string;
  username: string;
  token: string;
}

export interface ChatUser {
  id: string;
  name: string;
}

export interface Channel {
  id: string;
  name: string;
  image: string;
  ownerId: string;
  memberCount: number;
}

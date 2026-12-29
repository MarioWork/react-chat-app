import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export type StoredUser = {
  id: string;
  username: string;
  fullName: string;
  phoneNumber: string;
  passwordHash: string;
};

export type UserStore = {
  add: (user: StoredUser) => boolean;
  remove: (id: string) => void;
  findByUsername: (username: string) => StoredUser | undefined;
};

// Accounts stay on this server. Everything on a Stream user can be read by every other chat user.
export function createUserStore(databaseFile: string): UserStore {
  if (databaseFile !== ':memory:') mkdirSync(path.dirname(databaseFile), { recursive: true });

  const database = new DatabaseSync(databaseFile);
  // NOCASE: "Alex" and "alex" are the same account, so nobody can sign up as a lookalike.
  database.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT NOT NULL UNIQUE COLLATE NOCASE,
      fullName TEXT NOT NULL,
      phoneNumber TEXT NOT NULL,
      passwordHash TEXT NOT NULL
    ) STRICT
  `);

  const insert = database.prepare(`
    INSERT INTO users (id, username, fullName, phoneNumber, passwordHash)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT (username) DO NOTHING
  `);
  const remove = database.prepare('DELETE FROM users WHERE id = ?');
  const find = database.prepare('SELECT * FROM users WHERE username = ?');

  return {
    // The database decides if the name is taken, so two sign-ups at the same moment cannot both win.
    add: ({ id, username, fullName, phoneNumber, passwordHash }) =>
      insert.run(id, username, fullName, phoneNumber, passwordHash).changes === 1,
    remove: (id) => {
      remove.run(id);
    },
    findByUsername: (username) => find.get(username) as StoredUser | undefined,
  };
}

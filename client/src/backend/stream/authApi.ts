import type { Session } from '@app-types/models';
import type { Result } from '../chatBackend.type';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const SESSION_KEY = 'react-chat-app.session';
const DEFAULT_ERROR = 'Something went wrong. Try again later.';

export async function authenticate(path: 'login' | 'signup', body: object): Promise<Result<Session>> {
  try {
    const response = await fetch(`${API_URL}/auth/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = (await response.json()) as Session & { message?: string };
    if (!response.ok) return { success: false, error: data.message ?? DEFAULT_ERROR };

    const { userId, username, token } = data;
    const session = { userId, username, token };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return { success: true, data: session };
  } catch {
    return { success: false, error: 'Could not reach the server. Try again later.' };
  }
}

export function readSession(): Session | null {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) ?? 'null') as Session | null;
  } catch {
    return null;
  }
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}

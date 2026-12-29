import type { ChatBackend } from './chatBackend.type';

export type * from './chatBackend.type';

// The flag is fixed at build time, so each build contains only one of the two.
export async function loadBackend(): Promise<ChatBackend> {
  if (import.meta.env.VITE_DEMO === 'true') return (await import('./demo/demoBackend')).createDemoBackend();

  const apiKey = import.meta.env.VITE_STREAM_API_KEY;
  if (!apiKey) throw new Error('VITE_STREAM_API_KEY is missing. Copy .env.example to .env.local and fill it in.');

  const [{ StreamChat }, { createStreamBackend }] = await Promise.all([
    import('stream-chat'),
    import('./stream/streamBackend'),
  ]);
  return createStreamBackend(StreamChat.getInstance(apiKey));
}

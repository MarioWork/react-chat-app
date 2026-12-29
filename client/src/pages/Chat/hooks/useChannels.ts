import { useEffect, useState } from 'react';
import type { Channel, Session } from '@app-types/models';
import type { ChatBackend } from '@backend';

export function useChannels(backend: ChatBackend, session: Session) {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let isActive = true;
    let latestRequest = 0;

    async function load() {
      latestRequest += 1;
      const request = latestRequest;
      try {
        await backend.connect(session);
        const loadedChannels = await backend.getChannels();
        // Several changes can arrive together, and an older answer must not replace a newer one.
        if (!isActive || request !== latestRequest) return;
        setChannels(loadedChannels);
        setHasError(false);
      } catch {
        if (isActive) setHasError(true);
      }
      if (isActive) setIsLoading(false);
    }

    void load();
    const unsubscribe = backend.onChannelsChange(() => void load());
    return () => {
      isActive = false;
      unsubscribe();
    };
  }, [backend, session, attempt]);

  function retry() {
    setIsLoading(true);
    setHasError(false);
    setAttempt(attempt + 1);
  }

  // Falls back to the first channel when the selected one is gone.
  const selectedChannel = channels.find(({ id }) => id === selectedId) ?? channels.at(0) ?? null;

  return { channels, selectedChannel, isLoading, hasError, selectChannel: setSelectedId, retry };
}

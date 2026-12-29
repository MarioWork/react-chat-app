import { useEffect, useState } from 'react';
import type { ChatUser } from '@app-types/models';
import type { ChatBackend } from '@backend';

const SEARCH_DELAY_MS = 300;
const LOAD_ERROR = 'Could not load the people. Close this window and try again.';

export function useMembers(backend: ChatBackend, channelId: string) {
  const [users, setUsers] = useState<ChatUser[]>([]);
  const [memberIds, setMemberIds] = useState<string[]>([]);
  const [searchText, setSearchText] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const search = searchText.trim();

  useEffect(() => {
    let isActive = true;

    async function load() {
      try {
        // Without a search the list shows who is in the channel.
        const members = await backend.getMembers(channelId);
        const foundUsers = search ? await backend.searchUsers(search) : members;
        if (!isActive) return;
        setMemberIds(members.map(({ id }) => id));
        setUsers(foundUsers);
        setError('');
      } catch {
        if (isActive) setError(LOAD_ERROR);
      }
      if (isActive) setIsLoading(false);
    }

    const timer = setTimeout(() => void load(), search ? SEARCH_DELAY_MS : 0);
    return () => {
      isActive = false;
      clearTimeout(timer);
    };
  }, [backend, channelId, search]);

  async function toggleMember(userId: string) {
    const isMember = memberIds.includes(userId);
    const result = isMember
      ? await backend.removeMember(channelId, userId)
      : await backend.addMember(channelId, userId);

    if (!result.success) {
      setError(result.error);
      return;
    }
    setError('');
    setMemberIds((current) => (isMember ? current.filter((id) => id !== userId) : [...current, userId]));
  }

  return { users, memberIds, searchText, setSearchText, error, isLoading, toggleMember };
}

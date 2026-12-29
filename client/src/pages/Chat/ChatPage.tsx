import { useState } from 'react';
import type { Session } from '@app-types/models';
import type { ChatBackend } from '@backend';
import { Layout } from './ChatPage.styled';
import ChatPane from './components/ChatPane';
import CreateChannelModal from './components/CreateChannelModal';
import MembersModal from './components/MembersModal';
import SideBar from './components/SideBar';
import { useChannels } from './hooks/useChannels';

type Props = { backend: ChatBackend; session: Session; onLogOut: () => void };

function ChatPage({ backend, session, onLogOut }: Props) {
  const [isCreating, setIsCreating] = useState(false);
  const [isManagingMembers, setIsManagingMembers] = useState(false);
  const { channels, selectedChannel, isLoading, hasError, selectChannel, retry } = useChannels(backend, session);

  function handleCreated(channelId: string) {
    setIsCreating(false);
    selectChannel(channelId);
  }

  return (
    <Layout>
      <SideBar
        channels={channels}
        selectedChannel={selectedChannel}
        userId={session.userId}
        onSelect={selectChannel}
        onCreate={() => setIsCreating(true)}
        onManageMembers={() => setIsManagingMembers(true)}
        onLogOut={onLogOut}
      />
      <ChatPane
        channel={selectedChannel}
        isLoading={isLoading}
        hasError={hasError}
        MessagePane={backend.MessagePane}
        onRetry={retry}
      />
      {isCreating ? (
        <CreateChannelModal backend={backend} onCreated={handleCreated} onClose={() => setIsCreating(false)} />
      ) : null}
      {isManagingMembers && selectedChannel ? (
        <MembersModal backend={backend} channel={selectedChannel} onClose={() => setIsManagingMembers(false)} />
      ) : null}
    </Layout>
  );
}

export default ChatPage;

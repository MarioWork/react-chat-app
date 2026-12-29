import type { ComponentType } from 'react';
import type { Channel } from '@app-types/models';
import type { MessagePaneProps } from '@backend';
import Button from '@components/Button';
import ErrorText from '@components/ErrorText';
import { Pane, PaneContent, PaneHeader, PaneMessage } from './ChatPane.styled';

type Props = {
  channel: Channel | null;
  isLoading: boolean;
  hasError: boolean;
  MessagePane: ComponentType<MessagePaneProps>;
  onRetry: () => void;
};

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

function ChatPane({ channel, isLoading, hasError, MessagePane, onRetry }: Props) {
  if (hasError) {
    return (
      <Pane>
        <PaneMessage>
          <ErrorText>Could not load your channels. Try again, or log out and log in again.</ErrorText>
          <Button type="button" onClick={onRetry}>
            Try again
          </Button>
        </PaneMessage>
      </Pane>
    );
  }

  if (!channel) {
    return (
      <Pane>
        <PaneMessage role="status">
          {isLoading ? 'Loading your channels...' : 'You have no channels yet. Create the first one.'}
        </PaneMessage>
      </Pane>
    );
  }

  return (
    <Pane>
      <PaneHeader>
        <h1>{capitalize(channel.name)}</h1>
        <p>{`${channel.memberCount} ${channel.memberCount === 1 ? 'member' : 'members'}`}</p>
      </PaneHeader>
      <PaneContent>
        <MessagePane key={channel.id} channelId={channel.id} />
      </PaneContent>
    </Pane>
  );
}

export default ChatPane;

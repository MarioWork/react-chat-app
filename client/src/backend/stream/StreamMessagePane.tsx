import type { Channel as StreamChannel, StreamChat } from 'stream-chat';
import {
  Channel,
  Chat,
  defaultMessageActionSet,
  MessageActions,
  MessageComposer,
  MessageList,
  WithComponents,
} from 'stream-chat-react';
import 'stream-chat-react/css/index.css';

type Props = { client: StreamChat; channel: StreamChannel };

// There is no thread panel, so "Thread reply" would open nothing.
const ACTIONS = defaultMessageActionSet.filter((action) => !('type' in action) || action.type !== 'reply');

function ActionsWithoutThreads() {
  return <MessageActions messageActionSet={ACTIONS} />;
}

const COMPONENT_OVERRIDES = { MessageActions: ActionsWithoutThreads };

function StreamMessagePane({ client, channel }: Props) {
  return (
    <Chat client={client}>
      <WithComponents overrides={COMPONENT_OVERRIDES}>
        <Channel channel={channel}>
          <MessageList />
          <MessageComposer />
        </Channel>
      </WithComponents>
    </Chat>
  );
}

export default StreamMessagePane;

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { nanoid } from 'nanoid';
import type { DemoStore } from './demoStore';
import { Message, MessageForm, Messages, Pane } from './DemoMessagePane.styled';

type Props = { store: DemoStore; channelId: string; username: string };

// Stands in for the Stream components, which need an account and a connection.
function DemoMessagePane({ store, channelId, username }: Props) {
  const { channels } = useSyncExternalStore(store.subscribe, store.getState);
  const [text, setText] = useState('');
  const listRef = useRef<HTMLUListElement>(null);
  const messages = channels.find(({ id }) => id === channelId)?.messages ?? [];

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages.length]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!text.trim()) return;
    const message = { id: nanoid(), author: username, text: text.trim() };
    store.updateChannel(channelId, (channel) => ({ ...channel, messages: [...channel.messages, message] }));
    setText('');
  }

  return (
    <Pane>
      <Messages ref={listRef} aria-label="Messages" aria-live="polite">
        {messages.map(({ id, author, text: messageText }) => (
          <Message key={id} $isOwn={author === username}>
            <strong>{author}</strong>
            <p>{messageText}</p>
          </Message>
        ))}
      </Messages>
      <MessageForm onSubmit={handleSubmit}>
        <input
          aria-label="Message"
          placeholder="Type your message"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button type="submit">Send</button>
      </MessageForm>
    </Pane>
  );
}

export default DemoMessagePane;

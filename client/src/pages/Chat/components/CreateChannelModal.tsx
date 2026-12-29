import { useState, type FormEvent } from 'react';
import styled from 'styled-components';
import type { ChatBackend } from '@backend';
import Button from '@components/Button';
import ErrorText from '@components/ErrorText';
import Modal from '@components/Modal';
import TextField from '@components/TextField';

type Props = { backend: ChatBackend; onCreated: (channelId: string) => void; onClose: () => void };

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

function CreateChannelModal({ backend, onCreated, onClose }: Props) {
  const [name, setName] = useState('');
  const [image, setImage] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) {
      setError('Enter a name for the channel.');
      return;
    }

    setError('');
    setIsSending(true);
    const result = await backend.createChannel({ name: name.trim(), image: image.trim() });
    setIsSending(false);
    if (result.success) onCreated(result.data);
    else setError(result.error);
  }

  return (
    <Modal title="Create channel" onClose={onClose}>
      <Form onSubmit={(event) => void handleSubmit(event)}>
        <TextField label="Channel name" value={name} onChange={(event) => setName(event.target.value)} />
        <TextField
          label="Image address (optional)"
          type="url"
          placeholder="https://"
          value={image}
          onChange={(event) => setImage(event.target.value)}
        />
        {error ? <ErrorText>{error}</ErrorText> : null}
        <Button type="submit" disabled={isSending}>
          {isSending ? 'Creating...' : 'Create'}
        </Button>
      </Form>
    </Modal>
  );
}

export default CreateChannelModal;

import type { Channel } from '@app-types/models';
import type { ChatBackend } from '@backend';
import ErrorText from '@components/ErrorText';
import Modal from '@components/Modal';
import TextField from '@components/TextField';
import { useMembers } from '../hooks/useMembers';
import { UserList } from './UserListItem.styled';
import UserListItem from './UserListItem';

type Props = { backend: ChatBackend; channel: Channel; onClose: () => void };

function MembersModal({ backend, channel, onClose }: Props) {
  const { users, memberIds, searchText, setSearchText, error, isLoading, toggleMember } = useMembers(
    backend,
    channel.id,
  );

  return (
    <Modal title={`Members of ${channel.name}`} onClose={onClose}>
      <TextField
        label="Find people to add"
        type="search"
        placeholder="Username"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />
      {error ? <ErrorText>{error}</ErrorText> : null}
      <UserList aria-label="People">
        {users.map((user) => (
          <UserListItem
            key={user.id}
            user={user}
            isOwner={user.id === channel.ownerId}
            isMember={memberIds.includes(user.id)}
            onToggle={() => void toggleMember(user.id)}
          />
        ))}
      </UserList>
      {isLoading ? <p role="status">Loading...</p> : null}
      {!isLoading && !error && users.length === 0 ? <p role="status">Nobody found.</p> : null}
    </Modal>
  );
}

export default MembersModal;

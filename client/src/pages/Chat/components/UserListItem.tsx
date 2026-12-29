import { FaTimes, FaUserPlus } from 'react-icons/fa';
import type { ChatUser } from '@app-types/models';
import { ToggleButton, UserInitial, UserItem } from './UserListItem.styled';

type Props = { user: ChatUser; isOwner: boolean; isMember: boolean; onToggle: () => void };

function UserListItem({ user, isOwner, isMember, onToggle }: Props) {
  const Icon = isMember ? FaTimes : FaUserPlus;

  return (
    <UserItem>
      <UserInitial aria-hidden="true">{user.name.charAt(0).toUpperCase()}</UserInitial>
      <span>{user.name}</span>
      {isOwner ? (
        <strong>Admin</strong>
      ) : (
        <ToggleButton
          type="button"
          $isMember={isMember}
          aria-label={`${isMember ? 'Remove' : 'Add'} ${user.name}`}
          onClick={onToggle}
        >
          <Icon aria-hidden="true" />
        </ToggleButton>
      )}
    </UserItem>
  );
}

export default UserListItem;

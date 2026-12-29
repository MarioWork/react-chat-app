import { FaUser } from 'react-icons/fa';
import type { Channel } from '@app-types/models';
import { Initial, Item, SelectButton } from './ChannelItem.styled';
import { IconButton } from './SideBar.styled';

type Props = {
  channel: Channel;
  isSelected: boolean;
  isOwner: boolean;
  onSelect: () => void;
  onManageMembers: () => void;
};

function ChannelItem({ channel, isSelected, isOwner, onSelect, onManageMembers }: Props) {
  const { name, image } = channel;

  return (
    <Item $isSelected={isSelected}>
      <SelectButton type="button" aria-current={isSelected} onClick={onSelect}>
        {image ? <img src={image} alt="" /> : <Initial aria-hidden="true">{name.charAt(0).toUpperCase()}</Initial>}
        {name}
      </SelectButton>
      {isOwner && isSelected ? (
        <IconButton type="button" aria-label={`Members of ${name}`} onClick={onManageMembers}>
          <FaUser aria-hidden="true" />
        </IconButton>
      ) : null}
    </Item>
  );
}

export default ChannelItem;

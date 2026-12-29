import { FaPlus } from 'react-icons/fa';
import type { Channel } from '@app-types/models';
import Button from '@components/Button';
import ChannelItem from './ChannelItem';
import { Aside, ChannelList, IconButton, SideBarFooter, SideBarHeader } from './SideBar.styled';

type Props = {
  channels: Channel[];
  selectedChannel: Channel | null;
  userId: string;
  onSelect: (channelId: string) => void;
  onCreate: () => void;
  onManageMembers: () => void;
  onLogOut: () => void;
};

function SideBar({ channels, selectedChannel, userId, onSelect, onCreate, onManageMembers, onLogOut }: Props) {
  return (
    <Aside>
      <SideBarHeader>
        <h2>Channels</h2>
        <IconButton type="button" aria-label="Create channel" onClick={onCreate}>
          <FaPlus aria-hidden="true" />
        </IconButton>
      </SideBarHeader>
      <ChannelList aria-label="Channels">
        {channels.map((channel) => (
          <ChannelItem
            key={channel.id}
            channel={channel}
            isSelected={channel.id === selectedChannel?.id}
            isOwner={channel.ownerId === userId}
            onSelect={() => onSelect(channel.id)}
            onManageMembers={onManageMembers}
          />
        ))}
      </ChannelList>
      <SideBarFooter>
        <Button type="button" onClick={onLogOut}>
          Log out
        </Button>
      </SideBarFooter>
    </Aside>
  );
}

export default SideBar;

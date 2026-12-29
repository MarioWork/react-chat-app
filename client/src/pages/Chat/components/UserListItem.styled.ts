import styled from 'styled-components';

export const UserList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.8em;
  width: min(100%, 340px);
  margin: 0 auto;
  padding: 0;
  list-style: none;
`;

export const UserItem = styled.li`
  display: flex;
  align-items: center;
  gap: 0.6em;
  padding-right: 1em;
  border: 3px solid ${({ theme }) => theme.colors.frame};
  border-radius: 55px;

  & > span:nth-of-type(2) {
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
  }
`;

export const UserInitial = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  border-right: 3px solid ${({ theme }) => theme.colors.frame};
  border-radius: 0 50% 50% 0;
  color: ${({ theme }) => theme.colors.primaryText};
  font-size: 1.6em;
`;

export const ToggleButton = styled.button<{ $isMember: boolean }>`
  display: flex;
  padding: 0.2em;
  border: none;
  border-radius: 6px;
  background: none;
  color: ${({ theme, $isMember }) => ($isMember ? theme.colors.error : theme.colors.primaryText)};
  font-size: 1.4em;
  cursor: pointer;
`;

import styled from 'styled-components';

export const Pane = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`;

export const Messages = styled.ul`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.75em;
  min-height: 0;
  padding: 1.5em;
  overflow-y: auto;
  list-style: none;
`;

export const Message = styled.li<{ $isOwn: boolean }>`
  align-self: ${({ $isOwn }) => ($isOwn ? 'flex-end' : 'flex-start')};
  max-width: 75%;
  padding: 0.6em 1em;
  border-radius: 20px;
  background-color: ${({ $isOwn }) => ($isOwn ? '#fde3d9' : '#f0f0f0')};
  overflow-wrap: anywhere;

  & > strong {
    font-size: 0.8em;
  }
`;

export const MessageForm = styled.form`
  display: flex;
  gap: 0.5em;
  padding: 1em;
  border-top: 1px solid lightgrey;

  & > input {
    flex: 1;
    min-width: 0;
    padding: 0.6em 1.2em;
    border: 1px solid gray;
    border-radius: 20px;
    font: inherit;
  }

  & > button {
    padding: 0 1.4em;
    border: none;
    border-radius: 20px;
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.onPrimary};
    font: inherit;
    font-weight: bold;
    cursor: pointer;
  }
`;

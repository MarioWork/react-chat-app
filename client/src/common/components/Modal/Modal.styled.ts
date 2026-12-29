import styled from 'styled-components';

export const Dialog = styled.dialog`
  flex-direction: column;
  width: min(90vw, 600px);
  max-height: 80dvh;
  margin: auto;
  padding: 0;
  border: none;
  border-radius: 20px;
  background-color: white;
  color: inherit;

  &[open] {
    display: flex;
  }

  &::backdrop {
    background-color: rgb(0 0 0 / 50%);
  }
`;

export const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1em;
  padding: 1.2em 1.5em;
  box-shadow: 0 5px 10px lightgrey;

  & > h2 {
    flex: 1;
    min-width: 0;
    font-size: 1.3em;
    text-align: center;
    overflow-wrap: anywhere;
  }
`;

export const CloseButton = styled.button`
  display: flex;
  padding: 0.2em;
  border: none;
  border-radius: 6px;
  background: none;
  color: inherit;
  font-size: 1.5em;
  cursor: pointer;
`;

export const ModalBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
  min-height: 0;
  padding: 1.5em;
  overflow-y: auto;
`;

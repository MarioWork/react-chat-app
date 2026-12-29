import styled from 'styled-components';

export const Pane = styled.main`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  border-radius: 10px 10px 0 0;
  background-color: white;
  overflow: hidden;
`;

export const PaneHeader = styled.header`
  padding: 0.8em 2em;
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.onPrimary};
  box-shadow: 0 5px 10px lightgrey;
  z-index: 1;

  & > h1 {
    font-size: 1.4em;
    overflow-wrap: anywhere;
  }

  & > p {
    font-size: 0.85em;
    font-weight: bold;
  }
`;

export const PaneContent = styled.div`
  flex: 1;
  min-height: 0;
`;

export const PaneMessage = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
  max-width: 22em;
  margin: auto;
  padding: 1em;
  text-align: center;
`;

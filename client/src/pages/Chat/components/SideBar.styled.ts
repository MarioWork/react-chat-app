import styled from 'styled-components';

export const Aside = styled.aside`
  display: flex;
  flex-direction: column;
  width: max(20vw, 240px);
  border-radius: 10px 10px 0 0;
  background-color: white;
  overflow: hidden;

  @media (max-width: ${({ theme }) => theme.mobile}) {
    width: 100%;
    max-height: 38dvh;
    border-radius: 10px;
  }
`;

export const SideBarHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1em 1.5em;
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.onPrimary};
  box-shadow: 0 5px 10px lightgrey;

  & > h2 {
    font-size: 1.15em;
  }

  @media (max-width: ${({ theme }) => theme.mobile}) {
    padding: 0.5em 1.5em;
  }
`;

export const IconButton = styled.button`
  display: flex;
  padding: 0.5em;
  border: none;
  border-radius: 6px;
  background: none;
  color: inherit;
  font-size: 1em;
  cursor: pointer;
`;

export const ChannelList = styled.ul`
  flex: 1;
  min-height: 0;
  padding: 1em 0.5em;
  overflow-y: auto;
  list-style: none;

  @media (max-width: ${({ theme }) => theme.mobile}) {
    padding: 0.5em;
  }
`;

export const SideBarFooter = styled.div`
  padding: 0.5em 0.5em 1em;

  @media (max-width: ${({ theme }) => theme.mobile}) {
    padding: 0.5em;
  }
`;

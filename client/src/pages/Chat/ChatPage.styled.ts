import styled from 'styled-components';

export const Layout = styled.div`
  display: flex;
  gap: 0.5em;
  height: 100dvh;
  padding: 1em 0.5em 0;

  @media (max-width: ${({ theme }) => theme.mobile}) {
    flex-direction: column;
    padding: 0.3em 0.3em 0;
  }
`;

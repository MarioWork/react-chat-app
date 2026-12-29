import styled from 'styled-components';

export const Page = styled.main`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100dvh;
  padding: 1em;
`;

export const Card = styled.div`
  width: min(100%, 420px);
  border-radius: 20px;
  background-color: white;
  overflow: hidden;

  & > h1 {
    padding: 0.7em;
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.onPrimary};
    font-size: 1.6em;
    text-align: center;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1em;
  padding: 1.5em;
`;

export const SwitchButton = styled.button`
  padding: 0.4em;
  border: none;
  border-radius: 6px;
  background: none;
  color: ${({ theme }) => theme.colors.primaryText};
  font: inherit;
  text-decoration: underline;
  cursor: pointer;
`;

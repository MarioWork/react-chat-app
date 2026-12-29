import styled from 'styled-components';

const Button = styled.button`
  width: 100%;
  height: 40px;
  border: 2px solid ${({ theme }) => theme.colors.primary};
  border-radius: 20px;
  background-color: transparent;
  color: ${({ theme }) => theme.colors.primaryText};
  font: inherit;
  font-weight: bold;
  cursor: pointer;

  &:hover:not(:disabled) {
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.onPrimary};
  }

  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`;

export default Button;

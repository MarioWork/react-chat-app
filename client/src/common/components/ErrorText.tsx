import type { ReactNode } from 'react';
import styled from 'styled-components';

type Props = { children: ReactNode };

const Text = styled.p`
  color: ${({ theme }) => theme.colors.error};
  font-weight: bold;
`;

function ErrorText({ children }: Props) {
  return <Text role="alert">{children}</Text>;
}

export default ErrorText;

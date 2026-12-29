import type { ComponentProps } from 'react';
import styled from 'styled-components';

type Props = Omit<ComponentProps<'input'>, 'ref'> & { label: string };

const Label = styled.label`
  display: block;
  width: 100%;
  font-size: 0.9em;

  & > input {
    display: block;
    width: 100%;
    margin-top: 0.3em;
    padding: 0.6em 1.2em;
    border: 1px solid gray;
    border-radius: 20px;
    font: inherit;
  }
`;

function TextField({ label, ...inputProps }: Props) {
  return (
    <Label>
      {label}
      <input type="text" {...inputProps} />
    </Label>
  );
}

export default TextField;

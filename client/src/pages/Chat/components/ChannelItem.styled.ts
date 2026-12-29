import styled from 'styled-components';

export const Item = styled.li<{ $isSelected: boolean }>`
  display: flex;
  align-items: center;
  margin-bottom: 0.6em;
  border-radius: 20px;
  color: ${({ theme }) => theme.colors.primaryText};
  box-shadow: ${({ $isSelected }) => ($isSelected ? '0 4px 8px 0 rgb(0 0 0 / 20%)' : 'none')};

  &:hover {
    box-shadow: 0 4px 8px 0 rgb(0 0 0 / 20%);
  }
`;

export const SelectButton = styled.button`
  display: flex;
  flex: 1;
  align-items: center;
  gap: 0.6em;
  min-width: 0;
  padding: 0.5em;
  border: none;
  border-radius: 20px;
  background: none;
  color: #222;
  font: inherit;
  text-align: left;
  overflow-wrap: anywhere;
  cursor: pointer;

  & > img {
    flex-shrink: 0;
    width: 50px;
    height: 50px;
    border: 3px solid ${({ theme }) => theme.colors.frame};
    border-radius: 50%;
    object-fit: cover;
  }
`;

export const Initial = styled.span`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  border: 3px solid ${({ theme }) => theme.colors.frame};
  border-radius: 50%;
  color: ${({ theme }) => theme.colors.primaryText};
  font-size: 1.6em;
  font-weight: bold;
`;

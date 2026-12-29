import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
  }

  body {
    background-color: ${({ theme }) => theme.colors.frame};
    color: #222;
    font-family: 'Open Sans', system-ui, sans-serif;
  }

  :focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.primaryText};
    outline-offset: 2px;
  }
`;

export default GlobalStyles;

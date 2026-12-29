import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from 'styled-components';
import GlobalStyles from '@application/theme/GlobalStyles';
import { theme } from '@application/theme/theme';
import { loadBackend } from '@backend';
import App from './App';

const backend = await loadBackend();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <App backend={backend} />
    </ThemeProvider>
  </StrictMode>,
);

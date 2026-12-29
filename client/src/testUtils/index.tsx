import type { ReactElement } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEventBase from '@testing-library/user-event';
import { ThemeProvider } from 'styled-components';
import { theme } from '@application/theme/theme';

// `delay: null` drops the waits between key presses.
export const userEvent = userEventBase.setup({ delay: null });

export const renderWithTheme = (element: ReactElement) =>
  render(<ThemeProvider theme={theme}>{element}</ThemeProvider>);

export { screen, within };

import 'styled-components';
import type { Theme } from './theme';

declare module 'styled-components' {
  // Merging with the library's own interface is how it gets the theme type.
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends Theme {}
}

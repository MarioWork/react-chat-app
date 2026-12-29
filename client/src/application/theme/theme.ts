export const theme = {
  colors: {
    primary: '#f78e69',
    // The brand colour is too light for text on white, or behind white text.
    primaryText: '#a8401a',
    onPrimary: '#33140a',
    frame: '#dbdbdb',
    error: '#b3261e',
  },
  mobile: '768px',
};

export type Theme = typeof theme;

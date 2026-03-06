import { createTheme, Theme } from '@mui/material/styles';

export const theme: Theme = createTheme({
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          color: '#1f1f1f',
          fontFamily: "'Roboto', sans-serif",
        },
        'a:visited': {
          color: 'inherit',
          textDecoration: 'none',
        },
      },
    },
  },
});

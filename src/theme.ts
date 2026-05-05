import { createTheme, responsiveFontSizes } from '@mui/material/styles';
import { green } from '@mui/material/colors';

let theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2d5a27',
      light: '#4a8c42',
      dark: '#1a3a16',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#8b6914',
      light: '#c49a30',
      dark: '#5a4409',
      contrastText: '#ffffff',
    },
    background: {
      default: '#fafaf7',
      paper: '#ffffff',
    },
    text: {
      primary: '#1c2b1a',
      secondary: '#4a5e47',
    },
    success: {
      main: green[700],
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 800,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontWeight: 700,
      letterSpacing: '-0.01em',
    },
    h3: {
      fontWeight: 700,
    },
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
    button: {
      fontWeight: 600,
      letterSpacing: '0.04em',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: false,
      },
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 6,
          padding: '12px 28px',
          fontSize: '1rem',
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #2d5a27 0%, #4a8c42 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #1a3a16 0%, #2d5a27 100%)',
          },
        },
        outlinedPrimary: {
          borderWidth: 2,
          '&:hover': {
            borderWidth: 2,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
});

theme = responsiveFontSizes(theme);

export default theme;

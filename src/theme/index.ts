import { createTheme } from '@mui/material/styles'
import { ptBR } from '@mui/material/locale'
import { ptBR as dataGridPtBR } from '@mui/x-data-grid/locales'

const theme = createTheme(
  {
    palette: {
      mode: 'light',
      primary: {
        main: '#1976d2',
      },
      secondary: {
        main: '#9c27b0',
      },
      background: {
        default: '#f5f5f5',
      },
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    },
    shape: {
      borderRadius: 8,
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            boxShadow: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)',
          },
        },
      },
    },
  },
  ptBR,
  dataGridPtBR
)

export default theme

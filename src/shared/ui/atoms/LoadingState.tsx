import { Box, CircularProgress } from '@mui/material'

export interface LoadingStateProps {
  fullHeight?: boolean
  mt?: number
}

export function LoadingState({ fullHeight = false, mt = 4 }: LoadingStateProps) {
  return (
    <Box
      sx={
        fullHeight
          ? { display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }
          : { display: 'flex', justifyContent: 'center', mt }
      }
    >
      <CircularProgress />
    </Box>
  )
}

export default LoadingState

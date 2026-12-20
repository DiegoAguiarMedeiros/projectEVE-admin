import { Box } from '@mui/material'

export interface ColorSwatchProps {
  color: string
  size?: number
  showLabel?: boolean
}

export function ColorSwatch({ color, size = 18, showLabel = true }: ColorSwatchProps) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Box
        sx={{
          width: size,
          height: size,
          borderRadius: '50%',
          bgcolor: color,
          border: '1px solid rgba(0,0,0,0.15)',
          flexShrink: 0,
        }}
      />
      {showLabel && color}
    </Box>
  )
}

export default ColorSwatch

import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import CancelIcon from '@mui/icons-material/Cancel'

export interface BooleanStatusIconProps {
  value: boolean
}

export function BooleanStatusIcon({ value }: BooleanStatusIconProps) {
  return value ? (
    <CheckCircleIcon color="success" fontSize="small" />
  ) : (
    <CancelIcon color="disabled" fontSize="small" />
  )
}

export default BooleanStatusIcon

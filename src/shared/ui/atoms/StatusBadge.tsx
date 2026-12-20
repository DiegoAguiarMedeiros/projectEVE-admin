import { Chip } from '@mui/material'
import { useTranslation } from 'react-i18next'

export interface StatusBadgeProps {
  active: boolean
}

export function StatusBadge({ active }: StatusBadgeProps) {
  const { t } = useTranslation()

  return (
    <Chip
      label={active ? t('common.active') : t('common.inactive')}
      color={active ? 'success' : 'default'}
      size="small"
    />
  )
}

export default StatusBadge

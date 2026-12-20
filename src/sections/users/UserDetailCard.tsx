import {
  Card,
  CardContent,
  Typography,
  Chip,
  Grid,
  Divider,
} from '@mui/material'
import { useTranslation } from 'react-i18next'
import { BooleanStatusIcon, InfoRow } from 'src/shared/ui'
import type { AdminUserDTO } from 'src/types/user.types'

interface UserDetailCardProps {
  user: AdminUserDTO
}

export default function UserDetailCard({ user }: UserDetailCardProps) {
  const { t } = useTranslation()

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          {user.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {user.email}
        </Typography>
        <Divider sx={{ my: 2 }} />
        <Grid container spacing={0}>
          <Grid size={12}>
            <InfoRow
              label={t('users.isAdmin')}
              value={
                user.isAdminUser ? (
                  <Chip label="Admin" color="primary" size="small" />
                ) : (
                  <Chip label={t('users.regular')} size="small" />
                )
              }
            />
            <InfoRow
              label={t('users.isDeleted')}
              value={
                <Chip
                  label={user.isDeleted ? t('users.deleted') : t('users.active')}
                  color={user.isDeleted ? 'default' : 'success'}
                  size="small"
                />
              }
            />
            <InfoRow
              label={t('users.emailVerified')}
              value={<BooleanStatusIcon value={user.isEmailVerified} />}
            />
            <InfoRow
              label={t('users.registrationComplete')}
              value={<BooleanStatusIcon value={user.isRegistrationComplete} />}
            />
            <InfoRow
              label={t('users.createdAt')}
              value={
                <Typography variant="body2">
                  {user.createdAt ? new Date(user.createdAt).toLocaleString('pt-BR') : '-'}
                </Typography>
              }
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

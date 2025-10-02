import {
  Alert, AlertTitle,
  Box,
  Button, Grid2, List, ListItemButton, ListItemText, Paper, Stack, Typography,
} from '@mui/material'
import { FileDownloadIcon, KeyboardArrowDown } from '@sds/icons'
import { useIntl } from 'react-intl'
import { DropdownChip } from '@sds/ui'
import { BASE_API_URL } from '../../../constants/index'
import { routes } from '../../../routes/routes'
import NavigationControls from '../../NavigationControls/NavigationControls'
import useSubmitModulo from './useSubmitModulo'

export default function SubmitModulo(props) {
  const {
    idSolicitud,
    modulo: {
      conf,
    },
    isReadOnly,
    navigateToStep,
  } = props

  const {
    onClose, onSubmit, transitions, transition, isSubmitLoading, errors,
  } = useSubmitModulo(idSolicitud)

  const intl = useIntl()
  const hasErrors = errors.find((step) => Object.keys(step.errors).length > 0) !== undefined

  return (
    <Paper elevation={0}>
      <Box display="flex" justifyContent="center" sx={{ pb: 4 }}>
        <Button onClick={() => window.open(`${BASE_API_URL}${routes.resguardo.replace(':id', idSolicitud)}`)} variant="contained" startIcon={<FileDownloadIcon />}>
          {intl.formatMessage({ id: 'downloadSummary' })}
        </Button>
      </Box>
      <Grid2
        container
        direction="column"
        spacing={4}
        sx={{
          justifyContent: 'center',
          alignItems: 'center',
          pt: 3,
        }}
      >
        <Box>
          <Typography align="center" variant="h5" paragraph>
            {intl.formatMessage({ id: 'reviewSummary' })}
            {intl.formatMessage({ id: 'backSummary' })}
          </Typography>
          <Typography align="center" variant="h5">
            {intl.formatMessage({ id: 'conditionSummary' })}
          </Typography>
        </Box>

        {
          hasErrors && (
            <Alert severity="warning">
              {intl.formatMessage({ id: 'submitModuloWarningInfo' })}
              <AlertTitle sx={{ pt: 1 }}>
                {intl.formatMessage({ id: 'submitModuloAlertInfo' })}
              </AlertTitle>
              <List dense>
                {errors.map(({ label }, index) => (
                  <ListItemButton
                    key={index}
                    onClick={() => navigateToStep(index)}
                  >
                    <ListItemText primary={`Sección: ${label}`} />
                  </ListItemButton>
                ))}
              </List>

            </Alert>
          )
        }
        {
          transitions?.length > 1 && (
            <Grid2 item xs={12}>
              <DropdownChip
                label={transition?.tos[0]}
                options={transitions}
                chipProps={{
                  color: 'primary',
                  onDelete: () => null,
                  deleteIcon: <KeyboardArrowDown />,
                }}
              />
            </Grid2>
          )
        }
      </Grid2>
    </Paper>
  )
}

import {
  Alert, AlertTitle,
  Box, Button, List, ListItemButton, ListItemText, Paper, Stack, Typography,
} from '@mui/material'
import { FileDownload } from '@mui/icons-material'
import { useIntl } from 'react-intl'
import { useFormConfig } from '../../../../providers/FormConfigProvider'
import useSubmitModule from './useSubmitModule'

export const SubmitModule = (props) => {
  const { stepSubmitProps } = useFormConfig()
  const intl = useIntl()

  const { errors, hasErrors, handleStepClick } = useSubmitModule()

  return (
    <Paper elevation={0}>
      <Stack spacing={4}>
        <Box display="flex" justifyContent="center">
          <Button
            variant="contained"
            startIcon={<FileDownload />}
            onClick={stepSubmitProps?.onDownload}
          >
            {intl.formatMessage({ id: 'downloadSummary' })}
          </Button>
        </Box>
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
            <Alert severity="warning" sx={{ borderRadius: 5 }}>
              {intl.formatMessage({ id: 'submitModuloWarningInfo' })}
              <AlertTitle sx={{ pt: 1 }}>
                {intl.formatMessage({ id: 'submitModuloAlertInfo' })}
              </AlertTitle>
              <List dense>
                {errors.map(({ name, stepIndex }, index) => (
                  <ListItemButton
                    key={index}
                    onClick={() => handleStepClick(stepIndex)}
                    sx={{ borderRadius: 4 }}

                  >
                    <ListItemText primary={`${intl.formatMessage({ id: 'seccion' })} ${name}`} />
                  </ListItemButton>
                ))}
              </List>
            </Alert>
          )
        }
      </Stack>

    </Paper>
  )
}

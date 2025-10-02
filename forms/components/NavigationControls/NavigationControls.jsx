import { Button, Stack } from '@mui/material'
import { useIntl } from 'react-intl'

export default function NavigationControls(props) {
  const {
    buttons = [],
  } = props
  const intl = useIntl()

  return (
    <Stack
      direction="row"
      justifyContent="space-evenly"
      alignItems="center"
      sx={{ width: '100%' }}
    >
      {
        buttons.map(({
          intlLabel, disabled, type, ...rest
        }) => (
          <Button
            key={intlLabel}
            disabled={String(disabled).toLowerCase() === 'true'}
            {...rest}
            type={type === 'submit' ? 'submit' : 'button'}
          >
            {intl.formatMessage({ id: intlLabel, defaultMessage: 'boton defecto' })}
          </Button>
        ))
      }
    </Stack>
  )
}

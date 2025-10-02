import { Typography } from '@mui/material'
import { MuiTelInput } from 'mui-tel-input'
import { useLanguage } from '@sds/intl'
import { useIntl } from 'react-intl'

const flagElement = (isoCode) => <Typography variant="body1">{isoCode}</Typography>

export default function Phone(props) {
  const {
    fieldConfig, isReadOnly, recipe, label,
  } = props
  const {
    fieldState,
    field: {
      ref: fieldRef,
      value,
      onChange,
      ...fieldProps
    },
  } = fieldConfig

  const { language } = useLanguage()
  const intl = useIntl()

  return (
    <MuiTelInput
      {...fieldProps}
      disabled={recipe?.disabled || fieldProps?.disabled}
      value={value ?? ''}
      inputRef={fieldRef}
      defaultCountry="ES"
      onChange={onChange}
      langOfCountryName={language}
      size="small"
      label={label}
      getFlagElement={flagElement}
      fullWidth
      error={Boolean(fieldState.error)}
      variant="outlined"
      forceCallingCode
      helperText={fieldState.invalid ? intl.formatMessage({ id: 'invalidPhone' }) : ''}
      slotProps={{
        ...isReadOnly && ({
          input: {
            ...isReadOnly && ({ readOnly: isReadOnly }),
          },
        }),
      }}
    />
  )
}

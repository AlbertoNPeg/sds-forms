import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { useLanguage } from '@sds/intl'
import { useIntl } from 'react-intl'
import useMuiDatePicker from './useMuiDatePicker'
import 'dayjs/locale/es'
import 'dayjs/locale/en'

export default function WrappedMuiDatePicker(props) {
  const { fieldConfig, recipe, isReadOnly, label } = props
  const { fieldState, field, isVisible } = fieldConfig
  const { language } = useLanguage()
  const intl = useIntl()
  const {
    datePickerProps,
    isDisabled,
    open,
    value,
    handleClose,
    handleChange,
  } = useMuiDatePicker(field, recipe)

  const disabled = isDisabled || field.disabled || recipe?.disabled

  return isVisible && (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale={language}>
      <DatePicker
        open={open}
        label={label}
        {...field}
        value={value}
        onChange={handleChange}
        onClose={handleClose}
        readOnly={isReadOnly}
        slotProps={{
          textField: {
            error: !!fieldState?.error && !disabled,
            helperText: fieldState?.error?.message,
            fullWidth: true,
          },
          actionBar: {
            actions: ['clear'],
          },
        }}
        disabled={disabled}
        localeText={{
          clearButtonLabel: intl.formatMessage({ id: 'clear' }),
        }}
        {...datePickerProps}
      />
    </LocalizationProvider>

  )
}

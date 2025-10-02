import {
  FormControl,
  FormLabel,
  FormControlLabel,
  FormHelperText,
  Checkbox,
} from '@mui/material'

export default function WrappedMuiCheckboxGroup(props) {
  const {
    recipe, fieldConfig, isReadOnly, label,
  } = props
  const { field, fieldState } = fieldConfig
  const { value, ...fieldRest } = field
  const { componentProps } = recipe

  return (
    <FormControl
      error={Boolean(fieldState.error)}
      disabled={field?.disabled || recipe?.disabled}
    >
      <FormLabel>{label}</FormLabel>
      <FormControlLabel
        control={(
          <Checkbox
            {...fieldRest}
            checked={value ?? false}
            onChange={(e) => field.onChange(e.target.checked)}
            color="primary"
          />
        )}
        label={componentProps?.label ?? ''}
      />
      <FormHelperText>{fieldState.error?.message}</FormHelperText>
    </FormControl>
  )
}

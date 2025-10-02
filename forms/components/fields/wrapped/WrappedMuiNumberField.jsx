import {
  TextField,
} from '@mui/material'

export default function WrappedMuiNumberField(props) {
  const { fieldConfig, recipe, isReadOnly, label } = props
  const { fieldState, field } = fieldConfig
  const { config: { disabled } } = recipe

  return (
    <TextField
      fullWidth
      size="small"
      error={Boolean(fieldState.error)}
      helperText={fieldState.error?.message}
      label={label}
      id={field.name}
      value={field?.value || ''}
      type="number"
      {...field}
      disabled={disabled || field?.disabled}
      onChange={field.onChange}
      onBlur={field.onBlur}
      inputProps={isReadOnly ? { readOnly: true } : undefined}
    />
  )
}

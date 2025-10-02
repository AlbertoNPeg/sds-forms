import {
  MenuItem,
  TextField,
} from '@mui/material'
import useWrappedMuiSelect from './useWrappedMuiSelect'

export default function WrappedMuiSelect(props) {
  const {
    fieldConfig: { fieldState, field }, recipe, isReadOnly, label,
  } = props
  const { options, isDisabled } = useWrappedMuiSelect(field, recipe)

  return (
    <TextField
      {...field}
      value={field.value ?? ''}
      fullWidth
      error={Boolean(fieldState.error)}
      helperText={fieldState.error?.message}
      label={label}
      select
      size="small"
      id={field.name}
      onBlur={field.onBlur}
      inputProps={isReadOnly ? { readOnly: true } : undefined}
      disabled={field?.disabled || isDisabled || recipe?.disabled}
    >
      {
          options?.map((option) => (
            <MenuItem
              key={`${field.name}-${option.value}`}
              value={option.value}
            >
              {option.label}
            </MenuItem>
          ))
      }
    </TextField>
  )
}

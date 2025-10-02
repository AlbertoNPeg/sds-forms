import {
  FormControl,
  FormGroup,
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

  const handleOnChange = (e) => {
    field.onChange({
      ...field.value,
      [e.target.id]: e.target.checked,
    })
  }

  return (
    <FormControl
      error={Boolean(fieldState.error)}
      disabled={field?.disabled || recipe?.disabled}
    >
      <FormLabel>{label}</FormLabel>
      <FormGroup
        row
        onBlur={field.onBlur}
      >
        {
          recipe.componentProps.options.value.map((option) => (
            <FormControlLabel
              key={`check-${option.id}`}
              value={option.value}
              sx={{
                pointerEvents: isReadOnly ? 'none' : 'auto',
              }}
              control={(
                <Checkbox
                  size="small"
                  id={option.id}
                  onChange={(e) => handleOnChange(e)}
                />
              )}
              label={option.label}
            />
          ))
        }
      </FormGroup>
      <FormHelperText>{fieldState.error?.message}</FormHelperText>
    </FormControl>
  )
}

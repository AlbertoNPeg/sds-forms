import {
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormHelperText,
} from '@mui/material'
import useRadioButtonGroup from './useRadioButtonGroup'

export default function RadioButtonGroup(props) {
  const {
    fieldConfig: { fieldState, field }, recipe, isReadOnly, label,
  } = props

  const { options } = useRadioButtonGroup(recipe)

  return (
    <FormControl
      component="fieldset"
      error={Boolean(fieldState.error)}
      disabled={field?.disabled || recipe?.disabled}
    >
      {label && <FormLabel component="legend">{label}</FormLabel>}

      <RadioGroup
        {...field}
        value={field.value}
        onChange={(e) => !isReadOnly && field.onChange(e.target.value)}
        row
      >
        {Array.isArray(options) && options.map((opt) => (
          <FormControlLabel
            key={String(opt.value)}
            value={opt.value}
            control={<Radio inputProps={isReadOnly ? { readOnly: true } : undefined} />}
            label={opt.label}
            disabled={field?.disabled || recipe?.disabled || isReadOnly}
          />
        ))}
      </RadioGroup>

      <FormHelperText>{fieldState.error ? fieldState.error.message : null}</FormHelperText>
    </FormControl>
  )
}

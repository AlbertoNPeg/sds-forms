import { Autocomplete, CircularProgress, TextField } from '@mui/material'
import { cloneElement } from 'react'
import useAutocomplete from './useAutocomplete'

export default function AutoComplete(props) {
  const {
    fieldConfig: { fieldState, field },
    label,
    recipe: {
      getOptions,
      // options: recipeOptions,
      componentProps,
      disabled,
      // getOptionLabel: recipeGetOptionLabel,
      isOptionEqualToValue,
      dependencies,
    },
    isReadOnly,
  } = props

  const {
    getOptionLabel,
    options,
    loading,
    isDisabled,
  } = useAutocomplete(field, {
    getOptions, componentProps, dependencies,
  })

  return (
    <Autocomplete
      options={options}
      disabled={isDisabled || disabled}
      value={field.value ?? ''}
      getOptionLabel={getOptionLabel}
      isOptionEqualToValue={isOptionEqualToValue}
      onChange={(event, newValue) => {
        field.onChange(newValue)
      }}
      onBlur={field.onBlur}
      renderInput={(params) => {
        const {
          inputProps, InputLabelProps, InputProps, ...rest
        } = params

        const configuredParams = isReadOnly ? (
          { inputProps: { ...inputProps, readOnly: isReadOnly }, ...rest }
        ) : (
          {
            ...params,
            InputProps: {
              ...InputProps,
              endAdornment: (
                <>
                  {loading ? <CircularProgress size={20} /> : null}
                  {InputProps?.endAdornment
                    && cloneElement(InputProps.endAdornment, { key: 'endAdornment' })}
                </>
              ),
            },
          }
        )

        return (
          <TextField
            {...configuredParams}
            label={label}
            error={Boolean(fieldState.error)}
            helperText={fieldState.error?.message}
          />
        )
      }}
    />
  )
}

import { Controller, useFormContext } from 'react-hook-form'
import { Grid2 } from '@mui/material'
import { renderField } from './renderFields'
import { useFieldDependencies } from '../../hooks/useFieldDependencies'

export default function FormFieldController(props) {
  const {
    field, responsiveSize, dynamicGroupIndex,
  } = props

  const {
    control,
  } = useFormContext()

  const { isVisible, isDisabled } = useFieldDependencies(field, dynamicGroupIndex)

  return (
    isVisible ? (
      <Grid2
        size={responsiveSize}
        key={field.name}
      >
        <Controller
          name={field.name}
          control={control}
          rules={field?.config?.rules || {}}
          disabled={field?.config?.rules?.disabled || isDisabled}
          render={(fieldConfig) => renderField(field, { isVisible, ...fieldConfig })}
        />
      </Grid2>
    ) : <></>

  )
}

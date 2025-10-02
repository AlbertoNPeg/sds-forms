import useFormFactory from './useFormGenerator'
import FormFieldController from '../FormFieldController/FormFieldController'

export default function FormFieldGenerator(props) {
  const {
    field, index, groupLength, dynamicGroupIndex,
  } = props

  const {
    calculatePaddingTop,
    getFieldResponsiveSize,
  } = useFormFactory()

  const responsiveSize = getFieldResponsiveSize(field.size)
  return (
    (
      <FormFieldController
        key={field.name}
        field={field}
        dynamicGroupIndex={dynamicGroupIndex}
        responsiveSize={responsiveSize}
        sx={calculatePaddingTop(
          responsiveSize,
          field.type,
          index,
          groupLength,
        )}
      />
    )
  )
}

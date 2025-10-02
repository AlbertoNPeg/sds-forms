import { get, merge, set } from 'lodash'

export const useFormTools = (methods) => {
  const hasNonRequiredValidationErrors = (fieldId, errors) => {
    const fieldError = get(errors, fieldId)
    if (fieldError) {
      if (fieldError.type === 'required') {
        return false
      }
    }
    return get(errors, fieldId) !== undefined
  }

  const handleDynamicSection = (layout, allValues) => {
    const acc = {}
    const groupName = layout.name
    const arrayValues = get(allValues, groupName) || []

    const filteredArray = arrayValues.map((item, index) => {
      const filteredItem = {}

      layout.fields.forEach((field) => {
        const fieldPath = field.name.replace('{n}', index)
        const errors = methods.getFieldState(fieldPath)

        if (!hasNonRequiredValidationErrors(fieldPath, errors)) {
          const attribute = field.name.split('.{n}.')[1]
          const attributeValue = get(item, attribute)

          set(filteredItem, attribute, attributeValue)
        }
      })
      return filteredItem
    })

    set(acc, groupName, filteredArray)
    return acc
  }

  const handleNormalSection = (layout, allValues, errors) => {
    const currentFieldIds = layout.fields.map((field) => field.name)

    return currentFieldIds.reduce((acc, name) => {
      const value = get(allValues, name)
      if (!hasNonRequiredValidationErrors(name, errors)) {
        set(acc, name, value)
      }
      return acc
    }, {})
  }

  const filterValidFields = (stepLayout) => {
    const acc = {}
    const allValues = methods.getValues()
    const { errors } = methods.formState

    stepLayout?.forEach((layout) => {
      const sectionValues = layout.dynamic
        ? handleDynamicSection(layout, allValues)
        : handleNormalSection(layout, allValues, errors)

      merge(acc, sectionValues)
    })

    return acc
  }

  return ({
    filterValidFields,
  })
}

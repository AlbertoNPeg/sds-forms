import { get, set } from 'lodash'

const hasNonRequiredValidationErrors = (fieldId, errors) => {
  const fieldError = get(errors, fieldId)
  if (fieldError) {
    if (fieldError.type === 'required') {
      return false
    }
  }
  return get(errors, fieldId) !== undefined
}

export const filterValidFields = (stepLayout, allValues, errors) => {
  const currentFieldIds = stepLayout
    ?.flatMap((layout) => layout.fields.map((field) => field.name))

  return currentFieldIds.reduce((acc, id) => {
    const value = get(allValues, id)
    if (!hasNonRequiredValidationErrors(id, errors)) {
      set(acc, id, value)
    }
    return acc
  }, {})
}

export const transformRegex = (field) => {
  const patternConf = field.config?.rules?.pattern
  if (patternConf && typeof patternConf.value === 'string') {
    try {
      field.config.rules.pattern.value = new RegExp(
        patternConf.value,
        patternConf.flags || '',
      )
    } catch (e) {
      console.warn(`Regex inválida en campo ${field.name}:`, e)
    }
  }
}

export const applyCustomValidations = (field, { intl }) => {
  const rules = {
    singleFile: (value) => {
      if (value instanceof File && value.type !== field?.componentProps?.inputProps?.accept) {
        return intl.formatMessage(
          { id: 'validateTypeFile' },
          { ext: field?.componentProps?.inputProps?.accept.split('/')[1] }, // Pasa la extensión dinámica
        )
      }

      if (value && typeof value === 'object'
        && typeof value.uri === 'string'
        && typeof value.name === 'string') {
        return true
      }

      return undefined
    },
    default: undefined,
  }
  if (field?.config?.rules) {
    field.config.rules.validate = rules[field.type] || rules.default
  }
}

export const isFormDataEmpty = (formData) => {
  return !Array.from(formData.entries()).some(([_, value]) => {
    if (value instanceof File) {
      return value.size > 0
    }
    return value !== '' && value !== null && value !== undefined
  })
}

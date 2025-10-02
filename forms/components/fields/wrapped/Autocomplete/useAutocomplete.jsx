import { useEffect, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { get } from 'lodash'
import { useLanguage } from '@sds/intl'
import { useFormConfig } from '../../../../providers/FormConfigProvider'

const useAutocomplete = (field, recipe) => {
  const { componentProps, dependencies = [] } = recipe
  const { language } = useLanguage()
  const methods = useFormContext()
  const { fetcher } = useFormConfig()
  const { options, getOptionLabel } = componentProps

  const {
    setError,
    watch,
  } = methods
  const formValues = watch()

  const dependentValues = dependencies.map((dep) => ({
    value: get(formValues, dep.field.name),
    type: dep.type,
    param: dep.param,
    attribute: dep.field.attribute,
  }))

  const isDisabled = dependencies.length > 0
    && dependentValues.some((dep) => !dep.value) || field.disabled

  const [componentState, setState] = useState({
    loading: options !== undefined && !isDisabled,
    error: false,
    options: options.value !== undefined && options.value.length > 0 ? options.value : [],
  })

  useEffect(() => {
    if (options !== undefined) {
      const allDependenciesFilled = dependencies.length === 0
        || dependentValues.every((dep) => dep.value !== undefined && dep.value !== null && dep.value !== '')

      if (!allDependenciesFilled) {
        return
      }

      let promise
      if (componentProps.options.type === 'function') {
        promise = options.value
      } else if (componentProps.options.type === 'fetch') {
        let { url, params } = options.value
        dependencies.forEach((dep, index) => {
          const depValue = dependentValues[index].value
          if (dep.param) {
            if (dep.field.attribute) {
              url = url.replace(dep.param, depValue[dep.field.attribute])
            } else {
              url = url.replace(dep.param, depValue)
            }
          }
        })
        promise = () => fetcher.get(url, { params })
      } else {
        throw new Error('getOptions must be a function or a valid URL')
      }

      promise()
        .then((response) => {
          if (response.status === 200) {
            let filteredOptions = response.data
            dependencies.forEach((dep, index) => {
              if (dep.type === 'filter' && dep.rule.type === 'notEquals') {
                const depValue = dependentValues[index].value
                const { attribute } = dep.rule // atributo a comparar
                filteredOptions = filteredOptions.filter((option) => {
                  return option[attribute] !== depValue[attribute]
                })
              }
            })

            setState((prevState) => ({
              ...prevState,
              options: filteredOptions,
              loading: false,
            }))
          }
        })
        .catch(() => {
          setError(field.name, {
            type: 500,
            message: 'Error al obtener los datos',
          })
          setState((prevState) => ({
            ...prevState,
            error: true,
            loading: false,
          }))
        })
    }
  }, [language, ...dependentValues.map((dep) => dep.value)])

  const safeGetOptionLabel = (getOptionLabel) => (option) => {
    if (!option) return ''
    if (typeof option === 'string') return option

    return getOptionLabel ? getOptionLabel(option) || '' : option.label || ''
  }

  return ({
    ...componentState,
    getOptionLabel: safeGetOptionLabel(getOptionLabel),
    isDisabled,
  })
}
export default useAutocomplete

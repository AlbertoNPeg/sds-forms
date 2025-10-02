import { useFormContext, useWatch } from 'react-hook-form'
import { useEffect, useState } from 'react'
import { get } from 'lodash'

export function useFieldDependencies(field, dynamicGroupIndex) {
  const {
    control,
    setValue,
    getValues,
  } = useFormContext()

  const [visibility, setVisibility] = useState(true)
  const [disabled, setDisabled] = useState(false)
  const [dynamicOptions, setDynamicOptions] = useState(undefined)

  const dependencyPaths = field?.dependencies
    ?.filter((dep) => dep.scope === 'global' && dep.field.name)
    ?.map((dep) => {
      if (dep.field.dynamic) {
        return dep.field.name.replace('{n}', dynamicGroupIndex)
      }
      return dep.field.name
    }) || []

  const watchedValues = useWatch({ control, name: dependencyPaths })

  const DEPENDENCIES_ACTIONS = {
    visibility: (dep, targetValue) => {
      if (dep.rule.type === 'equals') {
        setVisibility(targetValue === dep.value)
      }
      if (dep.rule.type === 'notEmpty') {
        setVisibility(!!targetValue)
      }
    },
    disabled: (dep, targetValue) => {
      if (dep.rule.type === 'empty') {
        setDisabled(!targetValue)
        if (!targetValue) {
          setValue(field.name, null)
        }
      }
    },
    options: (dep, targetValue) => {
      if (dep.fetchUrl) {
        const url = dep.fetchUrl.replace('{value}', targetValue)
        fetch(url)
          .then((res) => res.json())
          .then((data) => setDynamicOptions(data))
      }
    },
    value: (dep, targetValue) => {
      if (dep.rule === 'copy') {
        setValue(field.name, targetValue)
      }
      if (dep.rule === 'concat') {
        const val2 = getValues(dep.extraField)
        setValue(field.name, `${targetValue}-${val2}`)
      }
    },
    validation: (dep, targetValue) => {},
  }

  useEffect(() => {
    if (!field.dependencies) return

    const values = getValues()

    field.dependencies.forEach((dependency) => {
      const targetValue = get(values, dependency.field.dynamic
        ? dependency.field.name.replace('{n}', dynamicGroupIndex)
        : dependency.field.name)

      const action = DEPENDENCIES_ACTIONS[dependency.type]
        ? DEPENDENCIES_ACTIONS[dependency.type]
        : () => undefined

      action(dependency, targetValue)
    })
  }, [watchedValues]); // eslint-disable-line

  return {
    isVisible: visibility,
    isDisabled: disabled,
    options: dynamicOptions,
  }
}

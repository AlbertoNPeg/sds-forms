import { useFormContext } from 'react-hook-form'
import dayjs from 'dayjs'
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore'
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter'
import { get } from 'lodash'
import { useEffect } from 'react'
import { useLanguage } from '@sds/intl'

export default function useMuiDatePicker(field, recipe) {
  const { componentProps = {}, dependencies = [] } = recipe
  const {
    watch, setValue,
  } = useFormContext()
  const formValues = watch()
  const { language } = useLanguage()
  const formatDate = componentProps?.format || 'DD/MM/YYYY'
  const hasValidValue = !!field.value
  const value = hasValidValue
    ? dayjs(field.value, formatDate, 'es').locale(language)
    : null

  dayjs.extend(isSameOrAfter)
  dayjs.extend(isSameOrBefore)

  const getDatePickerProps = (dependsOn, dependentValue) => {
    if (!dependsOn || !dependsOn.field?.name || dependsOn?.type !== 'maxDate') {
      const minDateDayjs = dayjs(componentProps?.minDate, formatDate, 'es').locale(language)
      const maxDateDayjs = dayjs(componentProps?.maxDate, formatDate, 'es').locale(language)
      const { format, ...rest } = componentProps

      return {
        minDate: minDateDayjs,
        maxDate: maxDateDayjs,
        isDisabled: (dependsOn && !dependentValue),
        ...rest,
      }
    }

    const { rule: { quantity, unit } } = dependsOn
    const dependentValueDayjs = dayjs(dependentValue, formatDate, 'es').locale(language)
    const calculatedMaxDate = dayjs(dependentValue, formatDate, 'es').locale(language).add(quantity, unit)

    return {
      minDate: dependentValueDayjs,
      maxDate: calculatedMaxDate,
      isDisabled: (dependsOn && !dependentValue),
    }
  }

  const datePickerProps = dependencies.reduce((accumulator, dependency) => {
    if (dependency.type === 'maxDate') {
      return {
        ...accumulator,
        ...getDatePickerProps(dependency, get(formValues, dependency.field.name)),
      }
    }
    return accumulator
  }, componentProps)

  const handleClose = () => {}
  const handleClear = () => setValue(field.name, null)

  const handleChange = (date) => field.onChange(date.format(formatDate))

  /* useEffect(() => {
    if (dependsOn?.field?.id && !dependentValue) {
      setValue(field.name, null)
    }
  }, [dependentValue]) */

  useEffect(() => {
    const hasMissingDependencies = dependencies.some((dep) => {
      const depValue = get(formValues, dep.field?.id)
      return !depValue
    })

    if (hasMissingDependencies) {
      setValue(field.name, null)
    } else {
      const isValidNewValue = dependencies.reduce((acc, currentValue) => {
        let ret = true
        if (currentValue.type === 'maxDate') {
          const newStartDate = dayjs(get(formValues, currentValue.field?.id), 'DD/MM/YYYY')
          const endDateOfDateRange = dayjs(field.value, 'DD/MM/YYYY')
          const startDateOfDateRange = endDateOfDateRange
            .subtract(currentValue.rule.quantity, currentValue.rule.unit)

          const isBefore = newStartDate.isSameOrBefore(endDateOfDateRange)
          const isAfter = newStartDate.isSameOrAfter(startDateOfDateRange)

          ret = ret && isAfter && isBefore
        }
        return ret
      }, true)

      if (!isValidNewValue) {
        setValue(field.name, null)
      }
    }
  }, [
    // Reacciona a todos los valores dependientes
    ...dependencies.map((dep) => get(formValues, dep.field?.name)),
  ])

  return ({
    value,
    isDisabled: datePickerProps.isDisabled,
    datePickerProps,
    handleClose,
    handleClear,
    handleChange,
  })
}

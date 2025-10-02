import { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'
import { get } from 'lodash'

const useWrappedMuiSelect = (field, recipe) => {
  const { dependencies = [] } = recipe
  const { watch, setValue } = useFormContext()
  const formValues = watch()

  // Obtener valores de todos los campos de los que depende
  const dependentValues = dependencies.map((dep) => ({
    value: get(formValues, dep.field.name),
    type: dep.type,
    scope: dep.scope,
  }))

  const fieldValue = get(formValues, field.name)

  // Determinar si está deshabilitado (si alguna dependencia no tiene valor)
  const isDisabled = dependencies.length > 0
    && dependentValues.some((dep) => !dep.value)

  // Calcular opciones basadas en las dependencias
  const calculateOptions = () => {
    // Si no hay dependencias, devolver todas las opciones
    if (dependencies.length === 0) {
      return recipe.componentProps?.options?.value ?? []
    }

    let options = recipe.componentProps?.options?.value ?? []

    // Aplicar cada filtro de dependencia
    dependencies.forEach((dep, index) => {
      const currentDepValue = dependentValues[index].value

      if (dep.type === 'optionsMap') {
        // Mapeo de opciones directo
        options = options[currentDepValue] || []
      }
    })

    return options
  }

  const options = calculateOptions()

  useEffect(() => {
    if (dependencies.length > 0 && fieldValue) {
      // Verificar si el valor actual sigue siendo válido con las nuevas opciones
      const isValid = options.some((option) => option.value === fieldValue)
      if (!isValid) {
        setValue(field.name, '')
      }
    }
  }, [...dependentValues.map((dep) => dep.value)])

  return {
    options,
    isDisabled,
  }
}

export default useWrappedMuiSelect

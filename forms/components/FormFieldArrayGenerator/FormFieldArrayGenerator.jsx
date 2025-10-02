import {
  useFieldArray,
  useFormContext,
} from 'react-hook-form'
import {
  Box,
  Button,
  IconButton,
  Grid2, ListItemText, ListItem,
} from '@mui/material'
import { Add, Delete, Close } from '@sds/icons'
import { useIntl } from 'react-intl'
import FormFieldGenerator from '../FormFieldGenerator/FormFieldGenerator'
import { useFormConfig } from '../../providers/FormConfigProvider.jsx'

const FormFieldArrayGenerator = (props) => {
  const { group } = props
  const { control } = useFormContext()
  const { fields: fieldArrays, append, remove } = useFieldArray({
    control,
    name: group.name,
  })
  const { isReadOnly } = useFormConfig()
  const intl = useIntl()

  // Obtener configuración dinámica
  const dynamicConfig = group.dynamic
  const maxFields = dynamicConfig?.fieldLimits?.max || Infinity
  const minFields = dynamicConfig?.fieldLimits?.min || 1

  const handleAddField = () => {
    if (fieldArrays.length < maxFields) {
      append(dynamicConfig?.schema || {})
    }
  }

  const handleRemoveField = (index) => {
    if (fieldArrays.length > minFields) {
      remove(index)
    }
  }

  return (
    <Grid2
      container
      columnSpacing={4}
      key={group.name}
      spacing={3}
      sx={{ pb: 3 }}
    >
      {fieldArrays.map((fieldArray, index) => (
        <Grid2
          size={12}
          key={fieldArray.id}
        >
          {/* Botón para eliminar (solo mostrar si hay más del mínimo) */}
          {fieldArrays.length > minFields && (
            <IconButton
              onClick={() => handleRemoveField(index)}
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                color: 'error.main',
              }}
            >
              <Delete />
            </IconButton>
          )}
          <ListItem
            sx={{
              px: 0,
            }}
            secondaryAction={fieldArrays.length > minFields && (
              <IconButton
                edge="end"
                aria-label="delete"
                onClick={() => handleRemoveField(index)}
              >
                <Close />
              </IconButton>
            )}
          >
            <ListItemText
              primary={`${group.dynamic.itemLabel} ${index + 1}`}
            />
          </ListItem>
          <Grid2
            container
            columnSpacing={4}
            spacing={3}
            sx={{ pb: 3 }}
          >
            {group.fields.map((field) => {
              const fieldId = field.name.replace('{n}', index)
              return (
                <FormFieldGenerator
                  dynamicGroupIndex={index}
                  key={`FormFieldFactory-${fieldId}`}
                  field={{
                    ...field,
                    id: fieldId,
                    name: fieldId,
                  }}
                  index={index}
                  groupLength={group.fields.length}
                />
              )
            })}
          </Grid2>
        </Grid2>
      ))}
      <Box display="flex" justifyContent="flex-end" sx={{ width: '100%' }}>
        <Button
          onClick={handleAddField}
          variant="outlined"
          startIcon={<Add />}
          sx={{ mt: 1, alignSelf: 'flex-end' }}
          disabled={fieldArrays.length === maxFields || isReadOnly}
        >
          {intl.formatMessage({ id: 'add' })}
          {' '}
          {group.dynamic.itemLabel}
        </Button>
      </Box>
    </Grid2>
  )
}

export default FormFieldArrayGenerator

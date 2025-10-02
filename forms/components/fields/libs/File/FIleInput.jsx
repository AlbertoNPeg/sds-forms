import { MuiFileInput } from 'mui-file-input'
import { FileUploadIcon } from '@sds/icons'
import { IconButton } from '@mui/material'
import { useRef } from 'react'
import FilledFileInput from './FilledFileInput'
import { getRequiredLabel } from '../../../../utils/texts'

export default function FileInput(props) {
  const {
    fieldConfig, recipe, isReadOnly, label,
  } = props
  const { fieldState, field } = fieldConfig
  const fileInputRef = useRef(null)

  if (field.value && !fieldState.error) {
    return (
      <FilledFileInput
        label={label}
        value={field.value}
        recipe={recipe}
        isReadOnly={isReadOnly}
      />
    )
  }

  const handleOpenFileExplorer = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  return (
    <MuiFileInput
      {...field}
      id={field.name}
      inputRef={fileInputRef}
      placeholder={label}
      helperText={fieldState?.error?.message}
      error={!!fieldState.error}
      fullWidth
      disabled={isReadOnly || field.disabled || recipe.disabled}
      InputProps={{
        inputProps: {
          ...recipe?.componentProps?.inputProps,
        },
        readOnly: isReadOnly,
        endAdornment: (
          <IconButton
            disabled={field.disabled || recipe.disabled}
            size="small"
            sx={{ mr: '-12px' }}
            onClick={handleOpenFileExplorer}
          >
            <FileUploadIcon />
          </IconButton>
        ),
      }}
    />
  )
}

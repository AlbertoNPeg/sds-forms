import { InputAdornment, TextField } from '@mui/material'
import { FileDownloadIcon, Close } from '@sds/icons'
import { useFormContext } from 'react-hook-form'
import { useFormConfig } from '../../../../providers/FormConfigProvider'

const FilledFileInput = (props) => {
  const {
    value = {
      name: '',
      url: '',
    }, recipe, isReadOnly, label,
  } = props

  const { setValue } = useFormContext()
  const { appUrl } = useFormConfig()

  const handleFileDownload = (event) => {
    event.stopPropagation()
    if (value instanceof File) {
      const fileUrl = URL.createObjectURL(value)
      window.open(fileUrl, '_blank')
    } else {
      window.open(`${appUrl}${value.uri}`)
    }
  }

  const handleDeleteFile = (event) => {
    event.stopPropagation()
    setValue(recipe.id, null)
  }

  return (
    <TextField
      id={recipe.id}
      label={label}
      fullWidth
      value={value.name}
      onClick={handleFileDownload}
      sx={{
        cursor: 'pointer',
        '& .MuiOutlinedInput-root:hover fieldset': {
          borderColor: (theme) => theme.palette.action.disabled,
        },
      }}
      slotProps={{
        htmlInput: {
          style: {
            cursor: 'pointer',
          },
        },
        input: {
          style: {
            textDecoration: 'underline',
            cursor: 'pointer',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          },
          readOnly: isReadOnly,
          endAdornment: (
            <InputAdornment position="end">
              { isReadOnly
                ? <FileDownloadIcon />
                : <Close onClick={handleDeleteFile} />}
            </InputAdornment>
          ),
        },
      }}
    />
  )
}

export default FilledFileInput

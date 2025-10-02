import { useMediaQuery, useTheme } from '@mui/material'
import { FIELD_TYPES } from '@sds/forms'

export default function useFormGenerator() {
  const theme = useTheme()
  let filledSizeOfRow = 0
  const isTextFieldField = (type) => (
    ![FIELD_TYPES.radio, FIELD_TYPES.check].includes(type)
  )

  const isFirstLineOfFields = (size) => {
    if (filledSizeOfRow >= 12) {
      return false
    }
    filledSizeOfRow += size

    return filledSizeOfRow <= 12
  }
  const resetFilledSizeOfRow = (index, length) => {
    if (index === length - 1) {
      filledSizeOfRow = 0
    }
  }

  const calculatePaddingTop = (size, type, index, length) => {
    const isFirstLine = isFirstLineOfFields(size)
    let ret = isFirstLine ? { pt: 0.5 } : { pt: 3 }

    if (isTextFieldField(type)) {
      ret = isFirstLine ? { pt: 2 } : { pt: 4 }
    }
    resetFilledSizeOfRow(index, length)
    return ret
  }
  const getFieldResponsiveSize = (initialSize) => {
    const isXl = useMediaQuery(theme.breakpoints.only('xl'))
    const isLg = useMediaQuery(theme.breakpoints.only('lg'))
    const isMd = useMediaQuery(theme.breakpoints.only('md'))
    const isSm = useMediaQuery(theme.breakpoints.only('sm'))

    if (isLg || isMd || isXl) {
      return initialSize
    }

    if (isSm) {
      return initialSize === 12 ? 12 : 6
    }
    return 12
  }

  return ({
    calculatePaddingTop,
    getFieldResponsiveSize,
  })
}

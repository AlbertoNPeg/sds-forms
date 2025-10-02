import React from 'react'
import { Stack } from '@mui/material'
import usePreviewPDFModulo from './usePreviewPDFModulo'
import PDFViewer from '../../../PDFViewer/PDFViewer'

export default function PreviewPDFModulo(props) {
  const {
    step: { url },
  } = props

  const { resolvedUrl } = usePreviewPDFModulo({ url })

  return (
    <Stack spacing={4}>
      <PDFViewer url={resolvedUrl} />
    </Stack>
  )
}

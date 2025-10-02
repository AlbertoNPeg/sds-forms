import React, { useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/esm/Page/TextLayer.css'
import 'react-pdf/dist/esm/Page/AnnotationLayer.css'

import pdfWorker from 'pdfjs-dist/build/pdf.worker.min?url'
import {
  Box, CircularProgress, Fade,
} from '@mui/material'
import { useFormConfig } from '../../providers/FormConfigProvider'

// Configurar `pdf.js` para usar el worker local
pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker

const PDFViewer = ({ url }) => {
  const [numPages, setNumPages] = useState(null)
  const [pageNumber, setPageNumber] = useState(1)
  const [isLoaded, setIsLoaded] = useState(false) // Estado para animación
  const { appUrl } = useFormConfig()

  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        '& .react-pdf__Page__canvas': {
          boxShadow: 3,
          borderRadius: 3,
        },
      }}
    >
      <Document
        file={`${appUrl}${url}`}
        onLoadSuccess={({ numPages }) => {
          setNumPages(numPages)
          setIsLoaded(true)
        }}
        onLoadError={(error) => console.error('Error cargando PDF:', error)}
        loading={<CircularProgress size={32} />}
      >
        <Fade in={isLoaded} timeout={700}>
          <Box>
            <Page pageNumber={pageNumber} width={650} />
          </Box>
        </Fade>
      </Document>
    </Box>
  )
}

export default PDFViewer

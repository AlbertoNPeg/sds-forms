import { useNavigate } from 'react-router-dom'
import { useFormConfig } from '../../../../providers/FormConfigProvider'

export default function usePreviewPDFModulo({ url }) {
  const navigate = useNavigate()
  const { env } = useFormConfig()

  const onClose = () => navigate('/')

  const extractParams = (url) => Array.from(url.matchAll(/{([^{}]+)}/g), (m) => m[1])

  const replaceParams = (url, values) => extractParams(url).reduce(
    (acc, param) => acc.replace(`{${param}}`, values[param]),
    url,
  )

  return ({
    onClose,
    resolvedUrl: replaceParams(url, env),
  })
}

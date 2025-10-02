import { useNavigate } from 'react-router-dom'
import { enqueueSnackbar } from 'notistack'
import { useIntl } from 'react-intl'
import { useEffect, useState } from 'react'
import apiClient from '../../../services/apiClient'
import { routes } from '../../../routes/routes'
import {
  useSolicitudForm,
} from '../../../providers/SolicitudFormProvider'
import { transformTransitionsToChipOptions } from '../../../utils'

export default function useSubmitModulo(idSolicitud) {
  const [isSubmitLoading, setIsSubmitLoading] = useState(false)
  const [transition, setTransition] = useState(undefined)
  const { forms, nextButtonRef } = useSolicitudForm()

  const { data: transitions, isLoading } = apiClient.getTransicionesTramite(idSolicitud)

  const errors = Object.keys(forms)?.map((key) => {
    return { label: forms[key]?.label, errors: forms[key]?.errors }
  })

  useEffect(() => {
    if (!isLoading) {
      setTransition({ name: transitions[0]?.name, tos: [transitions[0]?.tos[0]] })
    }
  }, [transitions])

  const navigate = useNavigate()
  const intl = useIntl()
  const onClose = () => navigate(routes.home)

  const onSubmit = (event) => {
    setIsSubmitLoading(true)
    event.preventDefault()
    apiClient.updateSolicitud(idSolicitud, transition?.name)
      .then(() => {
        enqueueSnackbar(intl.formatMessage({ id: 'submitSolicitud' }), { variant: 'success' })
        setTimeout(() => {
          navigate(routes.home)
        }, 1000)
      })
      .catch((error) => {
        setIsSubmitLoading(false)
        enqueueSnackbar(error?.response?.data?.message, { variant: 'error' })
      })
  }

  return ({
    onSubmit,
    onClose,
    transitions: transformTransitionsToChipOptions(transitions, setTransition),
    transition,
    isSubmitLoading,
    errors,
    nextButtonRef,
  })
}

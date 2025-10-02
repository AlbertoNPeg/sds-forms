import {
  Container, Grid2,
} from '@mui/material'
import { FormProvider, useForm } from 'react-hook-form'
import { PADDING_CONTAINER } from '../../../../constants'
import { FormConfigProvider } from '../../providers/FormConfigProvider'
import { StepsGenerator } from '../StepsGenerator/StepsGenerator'
import NavigationControls from '../NavigationControls/NavigationControls'

const SingleStepForm = (props) => {
  const {
    formConfigProviderProps,
    useFormProps,
    modules,
    onSubmit,
    onError,
    containerProps = { maxWidth: 'md', sx: { py: PADDING_CONTAINER } },
    navigationButtonsProps = {
      buttons: [
        {
          intlLabel: 'closeButton',
          variant: 'text',
          disabled: 'false',
          type: 'onClick',
        },

        {
          intlLabel: 'continueButton',
          variant: 'contained',
          disabled: 'false',
          type: 'onClick',
        },
      ],
    },
  } = props

  const methods = useForm({ ...useFormProps })

  return (
    <FormConfigProvider {...formConfigProviderProps}>
      <Container {...containerProps}>
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(onSubmit, onError)}>
            <Grid2 container spacing={5}>
              <Grid2 size={12}>
                {modules.map((modulo) => {
                  return (
                    <StepsGenerator key={`step-${modulo.id}`} step={modulo} />
                  )
                })}
              </Grid2>
            </Grid2>
            {
              !formConfigProviderProps?.isReadOnly && (
                <Grid2 size={12}>
                  <NavigationControls {...navigationButtonsProps} />
                </Grid2>
              )
            }
          </form>
        </FormProvider>
      </Container>
    </FormConfigProvider>
  )
}
export default SingleStepForm

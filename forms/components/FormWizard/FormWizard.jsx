import { FormProvider } from 'react-hook-form'
import { Button, Container, Grid2 } from '@mui/material'
import { useFormWizard } from './useFormWizard'
import { StepsGenerator } from '../StepsGenerator/StepsGenerator'
import { FormStepper } from '../FormStepper/FormStepper'
import NavigationControls from '../NavigationControls/NavigationControls'

const FormWizard = (props) => {
  const {
    onSubmit,
    modulesAnswered,
    recipe,
    reactHookFormConf = undefined,
    onStepDraftSave = undefined,
    onClose = undefined,
  } = props

  const {
    methods,
    onSubmitReactHookForm,
    onErrorReactHookForm,
    handleStepClick,
    currentStep,
    steps,
    activeStep,
    navigationButtonsConf,
  } = useFormWizard(
    recipe,
    {
      reactHookFormConf,
      onStepDraftSave,
      onClose,
      onSubmit,
    },
    modulesAnswered,
  )

  return (
    <FormProvider {...methods}>
      <Container maxWidth="md">
        <form onSubmit={methods.handleSubmit(onSubmitReactHookForm, onErrorReactHookForm)}>
          <Grid2 container spacing={5}>
            <Grid2 size={12}>
              <FormStepper steps={steps} currentStep={currentStep} onStepClick={handleStepClick} />
            </Grid2>
            <Grid2 size={12}>
              <StepsGenerator step={activeStep} />
            </Grid2>
            <Grid2 size={12}>
              <NavigationControls
                buttons={navigationButtonsConf}
              />
            </Grid2>
          </Grid2>
        </form>
        <Button onClick={() => console.log(methods.getValues())}>GET VALUES</Button>
        <Button onClick={() => console.log(methods.getFieldState('formacion.grados.0.titulo'))}>TEST</Button>
        <Button onClick={() => console.log(methods.formState.errors)}>TEST</Button>
        <Button onClick={() => console.log(methods.getValues('formacion.grados'))}>TEST</Button>
      </Container>
    </FormProvider>
  )
}

export default FormWizard

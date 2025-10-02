import {
  Stepper, Step, StepButton, StepLabel, styled, StepConnector, stepConnectorClasses,
} from '@mui/material'
import { StepStatusIcon } from './StepStatusIcon'
import { useFormWizardStore } from '../../store/useFormWizardStore'
import { FormStep } from '../FormStep/FormStep'

const QontoConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 4,
    left: 'calc(-50% + 16px)',
    right: 'calc(50% + 16px)',
    paddingLeft: 2,
    paddingRight: 2,
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: theme.palette.primary.main,
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: theme.palette.primary.main,
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    borderColor: theme.palette.grey.A400,
    borderTopWidth: 3,
    borderRadius: 1,
    ...theme.applyStyles('dark', {
      borderColor: theme.palette.grey[800],
    }),
  },
}))

export const FormStepper = ({ steps, onStepClick }) => {
  const { stepStatus, currentStep } = useFormWizardStore()

  return (
    <FormStep>
      <Stepper activeStep={currentStep} alternativeLabel connector={<QontoConnector />}>
        {steps.map((step, index) => {
          const status = stepStatus[index]?.value
          const isCompleted = currentStep > index && status === 'valid'
          const isError = status === 'invalid'
          const isActive = currentStep === index

          return (
            <Step key={step.label} completed={isCompleted}>
              <StepButton onClick={() => onStepClick(index)}>
                <StepLabel
                  StepIconComponent={() => (
                    <StepStatusIcon
                      active={isActive}
                      isFutureStep={index > currentStep}
                      completed={isCompleted}
                      error={isError}
                    />
                  )}
                >
                  {step.label}
                </StepLabel>
              </StepButton>
            </Step>
          )
        })}
      </Stepper>
    </FormStep>

  )
}

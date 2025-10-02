import { useFormContext } from 'react-hook-form'
import { useFormWizardStore } from '../../../../store/useFormWizardStore'

export default function useSubmitModule() {
  const methods = useFormContext()
  const { stepStatus, setStep } = useFormWizardStore()

  // const hasErrors = errors.find((step) => Object.keys(step.errors).length > 0) !== undefined
  const hasErrors = stepStatus.some((status) => status.value !== 'valid')
  const handleStepClick = (stepIndex) => {
    setStep(stepIndex)
  }

  return {
    errors: stepStatus.filter((status) => status.value !== 'valid'),
    hasErrors,
    methods,
    handleStepClick,
  }
}

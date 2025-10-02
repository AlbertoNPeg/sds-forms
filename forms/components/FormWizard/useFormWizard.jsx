import { useForm } from 'react-hook-form'
import { useEffect, useState } from 'react'
import { useFormWizardStore } from '../../store/useFormWizardStore'
import { useAutoTriggerOnExistingData } from '../../hooks/useAutoTriggerOnExistingData'
import { useFormConfig } from '../../providers/FormConfigProvider'
import { useFormTools } from '../../hooks/useFormTools'

export const useFormWizard = (recipe, conf, modulesAnswered) => {
  const {
    reactHookFormConf, onStepDraftSave, onClose, onSubmit,
  } = conf

  const methods = useForm({
    shouldUnregister: false,
    ...reactHookFormConf,
  })

  const { filterValidFields } = useFormTools(methods)

  const [isLoading, setLoading] = useState({
    value: false,
    buttonClicked: undefined,
  })

  const {
    currentStep, setStep, setStepStatus, stepStatus, reset,
  } = useFormWizardStore()

  console.log('currentStep', currentStep)

  useEffect(() => {
    reset()
  }, [recipe])

  const { isReadOnly } = useFormConfig()

  const steps = {
    length: recipe.length,
    isLast: currentStep === recipe.length - 1,
    active: recipe[currentStep],
    value: recipe?.map((step) => ({
      label: step.nombre,
    })),
  }

  useAutoTriggerOnExistingData({
    condition: (
      steps.active.tipo === 'formulario'
      && modulesAnswered[steps.active.id] !== undefined
      && modulesAnswered[steps.active.id]?.answerId !== undefined
    ),
    currentStep,
    methods,
  })

  const validateCurrentStep = async (type) => {
    let isValid = true
    if (type === 'formulario') {
      isValid = await methods.trigger()
    }

    setStepStatus(
      currentStep,
      recipe[currentStep].nombre,
      currentStep,
      isValid ? 'valid' : 'invalid',
      { ...methods.formState.errors },
    )
    return isValid
  }

  const saveDraft = (handleThen, buttonClicked) => {
    setLoading({
      value: true,
      buttonClicked,
    })

    const { dirtyFields } = methods.formState
    const { errors } = methods.formState

    const validValues = filterValidFields(steps.active.receta?.layout)

    onStepDraftSave(
      steps.active,
      {
        currentData: validValues,
        dirtyFields,
        errors,
      },
    )
      .then(() => {
        handleThen()
      })
      .catch((error) => {
        console.error('Error al guardar el borrador:', error)
      }).finally(() => setLoading({
        value: false,
        buttonClicked: undefined,
      }))
  }

  // 🔄 Navegación
  const handleNext = async () => {
    const nextStep = currentStep + 1
    const isCurrentStepValid = await validateCurrentStep(steps.active.tipo)

    const isFormStep = steps.active.tipo === 'formulario'

    if (!isFormStep) {
      setStep(nextStep)
      return
    }
    if (isCurrentStepValid !== undefined) {
      if (onStepDraftSave) {
        saveDraft(() => setStep(nextStep), 'continueButton')
      } else {
        setStep(nextStep)
      }
    }
  }

  const handleBack = () => {
    const targetStep = currentStep - 1
    if (steps.active.tipo !== 'formulario') {
      setStep(targetStep)
    } else if (onStepDraftSave) {
      saveDraft(() => setStep(targetStep), 'backButton')
    } else if (currentStep > 0) {
      setStep(targetStep)
    }
  }

  const handleExit = () => {
    if (onStepDraftSave && steps.active.tipo === 'formulario') {
      saveDraft(onClose, 'closeButton')
    } else {
      onClose()
    }
  }

  const handleStepClick = (stepIndex) => {
    setStep(stepIndex)
  }

  const onSubmitReactHookForm = (data) => {
    setLoading({
      value: true,
      buttonClicked: 'sendButton',
    })
    onSubmit(data).finally(() => setLoading({
      value: false,
      buttonClicked: undefined,
    }))
  }

  const onErrorReactHookForm = () => {

  }

  // Configuración botones navegación
  const configureNavigationButtons = () => {
    const buttonActions = {
      closeButton: {
        onClick: handleExit,
        disabled: isLoading?.value,
      },
      continueButton: {
        onClick: handleNext,
        disabled: steps.isLast && stepStatus.filter((status) => status.value !== 'valid').length > 0,
      },
      backButton: {
        onClick: handleBack,
        disabled: isLoading?.value,
      },
      sendButton: {
        disabled: isLoading?.value
          || isReadOnly
          || (
            steps.isLast
            && stepStatus.filter((status) => status.value !== 'valid').length > 0
          ),
      },
    }
    return steps.active.conf.buttons.map((button) => (
      {
        ...button,
        disabled: buttonActions[button?.intlLabel]?.disabled ?? undefined,
        onClick: buttonActions[button?.intlLabel]?.onClick ?? undefined,
        loading: button?.intlLabel === isLoading?.buttonClicked,
      }
    ))
  }

  return ({
    handleBack,
    handleNext,
    handleStepClick,
    onSubmitReactHookForm,
    onErrorReactHookForm,
    handleExit,
    currentStep,
    methods,
    activeStep: steps.active,
    navigationButtonsConf: configureNavigationButtons(),
    isLastStep: steps.isLast,
    steps: steps.value,
  })
}

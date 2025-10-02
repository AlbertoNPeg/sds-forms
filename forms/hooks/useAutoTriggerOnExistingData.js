import { useEffect } from 'react'

export const useAutoTriggerOnExistingData = ({ condition, currentStep, methods }) => {
  useEffect(() => {
    if (condition) {
      methods.trigger()
    }
  }, [condition, currentStep])
}

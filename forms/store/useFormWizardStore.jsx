// store/useFormWizardStore.js
import { create } from 'zustand'

const initialState = {
  currentStep: 0,
  stepStatus: [], // 'untouched' | 'valid' | 'invalid'
  stepNames: [],
}

export const useFormWizardStore = create((set) => ({
  currentStep: 0,
  stepStatus: [], // 'untouched' | 'valid' | 'invalid'
  stepNames: [],
  setStep: (step) => set({ currentStep: step }),
  setStepStatus: (index, stepName, stepIndex, status, errors) => set((state) => {
    const next = [...state.stepStatus]
    next[index] = {
      value: status,
      name: stepName,
      stepIndex,
      errors,
    }
    return { stepStatus: next }
  }),
  setStepNames: (stepsNames) => set({ stepsNames }),
  reset: () => set((state) => ({
    ...initialState,
    currentStep: state.currentStep,
  })),
}))

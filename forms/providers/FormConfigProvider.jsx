import { createContext, useContext } from 'react'

const FormConfigContext = createContext({ isReadOnly: false })

export const useFormConfig = () => useContext(FormConfigContext)

export const FormConfigProvider = ({
  children,
  isReadOnly = false,
  isExpanded = false,
  fetcher,
  appUrl,
  stepSubmitProps,
  env = {},
}) => (
  <FormConfigContext.Provider value={{
    isReadOnly, isExpanded, fetcher, appUrl, stepSubmitProps, env,
  }}
  >
    {children}
  </FormConfigContext.Provider>
)

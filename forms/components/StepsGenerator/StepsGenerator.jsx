import { FormStep } from '../FormStep/FormStep'
import { FormModule } from './components/FormModule'
import { SubmitModule } from './components/SubmitModulo2/SubmitModule'
import PreviewPDFModulo from './components/PreviewPDFModulo/PreviewPDFModulo'
import { MODULOS_TYPE } from '../../../../constants'

const ModulesCollection = {
  [MODULOS_TYPE.FORM]: (props) => <FormModule {...props} />,
  [MODULOS_TYPE.ENVIO]: (props) => <SubmitModule {...props} />,
  [MODULOS_TYPE.PDF]: (props) => <PreviewPDFModulo {...props} />,
}

export const StepsGenerator = (props) => {
  const { step } = props

  if (!step) return null

  return (
    <FormStep key={step.name}>
      {ModulesCollection[step.tipo] ? ModulesCollection[step.tipo]({ ...props }) : <></>}
    </FormStep>
  )
}

import WrappedMuiTextField from '../fields/wrapped/WrappedMuiTextField'
import WrappedMuiSelect from '../fields/wrapped/select/WrappedMuiSelect'
import WrappedMuiNumberField from '../fields/wrapped/WrappedMuiNumberField'
import WrappedMuiDatePicker from '../fields/wrapped/DatePicker/WrappedMuiDatePicker'
import AutoComplete from '../fields/wrapped/Autocomplete/AutoComplete'
import WrappedMuiCheckboxGroup
  from '../fields/wrapped/WrappedMuiCheckbox/WrappedMuiCheckboxGroup'
import WrappedSingleCheckbox
  from '../fields/wrapped/WrappedMuiCheckbox/WrappedSingleMuiCheckbox'
import Phone from '../fields/libs/Phone'
import FileInput from '../fields/libs/File/FIleInput'
import { useFormConfig } from '../../providers/FormConfigProvider'
import { getRequiredLabel } from '../../utils/texts.js'
import RadioButtonGroup from '../fields/wrapped/RadioButtonsGroup/RadioButtonGroup.jsx'

export const fields = {

  select: (field, conf, isReadOnly, displayLabel) => (
    <WrappedMuiSelect
      label={displayLabel}
      fieldConfig={conf}
      recipe={field}
      isReadOnly={isReadOnly || field?.readOnly}
    />
  ),
  number: (field, conf, isReadOnly, displayLabel) => (
    <WrappedMuiNumberField
      label={displayLabel}
      fieldConfig={conf}
      recipe={field}
      isReadOnly={isReadOnly || field?.readOnly}
    />
  ),
  autocomplete: (field, conf, isReadOnly, displayLabel) => (
    <AutoComplete
      label={displayLabel}
      fieldConfig={conf}
      recipe={field}
      isReadOnly={isReadOnly || field?.readOnly}
    />
  ),
  datePicker: (field, conf, isReadOnly, displayLabel) => (
    <WrappedMuiDatePicker
      label={displayLabel}
      fieldConfig={conf}
      recipe={field}
      isReadOnly={isReadOnly || field?.readOnly}
    />
  ),
  radioGroup: (field, conf, isReadOnly, displayLabel) => (
    <RadioButtonGroup
      label={displayLabel}
      fieldConfig={conf}
      recipe={field}
      isReadOnly={isReadOnly || field?.readOnly}
    />
  ),
  checkbox: (field, conf, isReadOnly, displayLabel) => (
    <WrappedSingleCheckbox
      label={displayLabel}
      fieldConfig={conf}
      recipe={field}
      isReadOnly={isReadOnly || field?.readOnly}
    />
  ),
  checkboxGroup: (field, conf, isReadOnly, displayLabel) => (
    <WrappedMuiCheckboxGroup
      label={displayLabel}
      fieldConfig={conf}
      recipe={field}
      isReadOnly={isReadOnly || field?.readOnly}
    />
  ),
  phone: (field, conf, isReadOnly, displayLabel) => (
    <Phone
      label={displayLabel}
      fieldConfig={conf}
      recipe={field}
      isReadOnly={isReadOnly || field?.readOnly}
    />
  ),
  singleFile: (field, conf, isReadOnly, displayLabel) => (
    <FileInput
      label={displayLabel}
      fieldConfig={conf}
      recipe={field}
      isReadOnly={isReadOnly || field?.readOnly}
    />
  ),
  default: (field, conf, isReadOnly, displayLabel) => (
    <WrappedMuiTextField
      label={displayLabel}
      fieldConfig={conf}
      recipe={field}
      isReadOnly={isReadOnly || field?.readOnly}
    />
  ),
}

export const renderField = (field, reactHookFormConf) => {
  const { isReadOnly } = useFormConfig()
  const { label, config: { rules } } = field

  const displayLabel = getRequiredLabel(label, rules)

  return fields[field.type]
    ? fields[field.type](field, reactHookFormConf, isReadOnly, displayLabel)
    : fields.default(field, reactHookFormConf, isReadOnly, displayLabel)
}

export const getRequiredLabel = (label, rules) => {
  return rules?.required ? `${label} *` : label
}

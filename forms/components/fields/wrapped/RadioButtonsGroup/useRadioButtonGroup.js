const useRadioButtonGroup = (recipe) => {
  const options = recipe.componentProps?.options?.value ?? []

  return {
    options,
  }
}

export default useRadioButtonGroup

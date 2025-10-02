export default function useNavigationControls(buttons, context) {
  const processButton = ({ onClick, ...rest }) => {
    let disabled = context[rest.value]?.disabled
    if (rest.disabled) {
      disabled = rest.disabled && context[rest.value]?.disabled
    }

    if (!onClick) {
      return {
        ...rest,
        loading: context[rest.value]?.loading,
        ref: context[rest.value]?.ref,
        disabled,
      }
    }

    const { type, value } = onClick

    if (type === 'standardControl') {
      return {
        disabled,
        ...rest,
        ...context[rest.value],
      }
    }

    return {
      ...rest,
      disabled,
      ref: context[rest.value]?.ref,
      onClick: value,
    }
  }

  return buttons.map(processButton)
}

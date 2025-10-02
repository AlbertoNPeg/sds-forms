import { CheckOutlined, ErrorOutline, Circle } from '@mui/icons-material'

export const StepStatusIcon = (props) => {
  const {
    active, completed, error, isFutureStep,
  } = props
  const iconProps = {
    sx: {
      mt: '-5px',
    },
  }
  const dotSx = {
    fontSize: '10px',
  }

  if (active) return <Circle color="primary" sx={{ ...dotSx }} />
  if (completed && !isFutureStep) return <CheckOutlined color="primary" {...iconProps} />
  if (error) return <ErrorOutline color="primary" {...iconProps} />
  return (
    <Circle
      color="disabled"
      sx={{
        ...dotSx,
      }}
    />
  )
}

import {
  CardContent,
  CardHeader,
  Collapse,
  Grid2,
  Paper,
} from '@mui/material'
import { useState } from 'react'
import { RotateExpandMoreIcon } from '@sds/icons'

export const FormSection = (props) => {
  const {
    title, defaultExpanded = true, children,
  } = props
  const [expanded, setExpanded] = useState(defaultExpanded)

  const handleExpandClick = () => setExpanded(!expanded)

  return (
    <Grid2
      size={12}
      key={title}
    >
      <Paper elevation={0}>
        <CardHeader
          title={title}
          onClick={handleExpandClick}
          action={((
            <RotateExpandMoreIcon
              expanded={expanded}
              onClick={handleExpandClick}
            />
          ))}
          slotProps={{
            title: {
              variant: 'body2',
              sx: {
                cursor: 'pointer',
              },
            },
          }}
          sx={{ px: 0, pt: 0 }}
        />
        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <CardContent sx={{ p: 0, '&:last-child': { paddingBottom: 0 } }}>
            {children}
          </CardContent>
        </Collapse>
      </Paper>
    </Grid2>
  )
}

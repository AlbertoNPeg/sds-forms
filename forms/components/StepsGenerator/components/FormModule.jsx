import { Grid2 } from '@mui/material'
import { FormSection } from '../../FormSection/FormSection'
import FormFieldGenerator from '../../FormFieldGenerator/FormFieldGenerator'
import FormFieldArrayGenerator from '../../FormFieldArrayGenerator/FormFieldArrayGenerator'

export const FormModule = (props) => {
  const { step: { receta } } = props

  return (
    <>
      {receta.layout.map((group, index) => (
        <FormSection title={group.label} key={`${group.name}-${index}`} defaultExpanded={group?.conf?.expanded}>
          {
            group?.dynamic ? (
              <FormFieldArrayGenerator
                key={`FormFieldFactory-${group.name}`}
                group={group}
                index={index}
                groupLength={group.fields.length}
              />
            ) : (
              <Grid2
                container
                columnSpacing={4}
                key={group.key}
                spacing={3}
                sx={{ pb: 3 }}
              >
                {group.fields.map((field, index) => (
                  <FormFieldGenerator
                    key={`FormFieldFactory-${field.name}`}
                    field={field}
                    index={index}
                    groupLength={group.fields.length}
                  />
                ))}
              </Grid2>
            )
          }
        </FormSection>
      ))}
    </>
  )
}

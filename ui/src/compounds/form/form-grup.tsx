import type { FieldConfig } from '~/types/form'
import type { useForm } from '@tanstack/react-form'
import { useMemo } from 'react'
import { FIELD_LAYOUT } from '~/constants'
import { FormResolver } from '~/compounds/form/form-resolver'
import { Field } from '~/components/field'

interface FormFieldGroupProps {
  form: ReturnType<typeof useForm>
  fields: FieldConfig[]
  isViewMode: boolean
}

export const FormFieldGroup: React.FC<FormFieldGroupProps> = ({ form, fields, isViewMode }) => {
  const gridStyle = useMemo(
    () => ({
      gridTemplateRows: `repeat(${Math.ceil(fields.length / FIELD_LAYOUT.GRID_COLS)}, auto)`,
    }),
    [fields.length]
  )

  return (
    <Field
      data-form-preview={isViewMode}
      className={`grid grid-cols-${FIELD_LAYOUT.GRID_COLS} gap-6 ${FIELD_LAYOUT.CONTAINER_QUERY_SMALL} ${FIELD_LAYOUT.CONTAINER_QUERY_MEDIUM}`}
      style={gridStyle}
    >
      {fields.map((fieldConfig) => (
        <form.Field
          key={fieldConfig.name}
          name={fieldConfig.name}
          listeners={fieldConfig.listeners}
        >
          {(field) => <FormResolver field={field} config={fieldConfig} isViewMode={isViewMode} />}
        </form.Field>
      ))}
    </Field>
  )
}

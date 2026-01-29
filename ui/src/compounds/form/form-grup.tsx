import type { FieldConfig, FormGroup } from '~/types/form'
import type { useForm } from '@tanstack/react-form'
import { useMemo } from 'react'
import { cn } from '~/lib/utils'
import { FIELD_LAYOUT } from '~/constants'
import { FormResolver } from '~/compounds/form/form-resolver'
import { Field } from '~/components/field'

interface FormFieldGroupProps extends Pick<FormGroup, 'column'> {
  form: ReturnType<typeof useForm>
  fields: FieldConfig[]
  isViewMode: boolean
}

export const FormFieldGroup: React.FC<FormFieldGroupProps> = ({
  form,
  fields,
  isViewMode,
  column = FIELD_LAYOUT.GRID_COLS,
}) => {
  const col = Math.min(column, Math.max(column, FIELD_LAYOUT.GRID_COLS))
  const gridStyle = useMemo(
    () => ({
      gridTemplateColumns: `repeat(${col}, minmax(0, 1fr))`,
      gridTemplateRows: `repeat(${Math.ceil(fields.length / col)}, auto)`,
    }),
    [col, fields.length]
  )

  return (
    <Field
      data-form-preview={isViewMode} // Track preview mode
      style={gridStyle}
      className={cn(
        // 'grid grid-cols-2 gap-6',
        'grid gap-6',
        FIELD_LAYOUT.CONTAINER_QUERY_SMALL,
        FIELD_LAYOUT.CONTAINER_QUERY_MEDIUM
      )}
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

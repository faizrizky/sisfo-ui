import { cn } from '~/lib/utils'
import { RequiredAsterisk } from '~/compounds/form/shared/field-required'
import { FieldEyebrow } from '~/compounds/form/shared/field-eyebrow'
import { Field } from '~/components/field'

export interface FieldWrapperProps {
  fieldName: string
  label: string
  required?: boolean
  isViewMode: boolean
  className?: string
  children: React.ReactNode
}

export const FieldWrapper: React.FC<FieldWrapperProps> = ({
  fieldName,
  label,
  required,
  isViewMode,
  className,
  children,
}) => {
  return (
    <Field
      data-invalid={false}
      className={cn(
        '*:text-left *:first:cursor-default *:first:gap-0.5 *:first:select-none',
        'in-data-[form-preview=true]:md:@min-[1080px]/field-group:items-start',
        'in-data-[form-preview=true]:md:@min-[1080px]/field-group:gap-x-6',
        'in-data-[form-preview=true]:md:@min-[1080px]/field-group:grid',
        'in-data-[form-preview=true]:md:@min-[1080px]/field-group:grid-cols-[223px_1fr]',
        className
      )}
    >
      <FieldEyebrow htmlFor={fieldName}>
        {label}
        {required && !isViewMode && <RequiredAsterisk />}
      </FieldEyebrow>
      {children}
    </Field>
  )
}

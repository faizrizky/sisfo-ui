import type { Label } from '../label'
import { default as React } from 'react'
import { cn } from '@/lib/utils'
import { useFieldContext } from '../hooks/useAppForm'
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } from '../field'

interface LabelProps {
  label: string
  description?: string
  required?: boolean
  orientation?: 'vertical' | 'horizontal' | 'responsive'
  className?: HTMLLabelElement['className']
  children?: React.ReactNode
}

function FormLabel({
  label,
  description,
  required,
  orientation = 'vertical',
  className,
  hidden,
  children,
  ...restProps
}: LabelProps & React.ComponentProps<typeof Label>) {
  const field = useFieldContext()
  const isTouched = field.state.meta.isTouched
  const errorMessage = (field.state.meta.errors as { message: string }[])?.[0]?.message

  return (
    <FieldGroup>
      <Field className='gap-2' orientation={orientation} hidden={hidden}>
        <FieldContent
          className={cn(
            'flex-none',
            {
              'flex-row flex-wrap justify-between': orientation === 'vertical',
            },
            { hidden: !label && !required && !description }
          )}
        >
          <FieldLabel {...restProps} className={cn('gap-1 text-base font-semibold', className)}>
            {label}
            {required && <span className='text-destructive'>*</span>}
          </FieldLabel>
        </FieldContent>
        <div className='flex flex-1 flex-col gap-2'>
          {children}
          {isTouched && !!errorMessage ? (
            <FieldError>{errorMessage}</FieldError>
          ) : (
            description && <FieldDescription>{description}</FieldDescription>
          )}
        </div>
      </Field>
    </FieldGroup>
  )
}

export default FormLabel

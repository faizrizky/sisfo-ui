import type { Label } from '$/ui/label'
import { default as React } from 'react'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '$/ui/field'
import { cn } from '$/lib/utils'
import { useFieldContext } from '$/hooks/useAppForm'

interface LabelProps {
  label?: string
  description?: string
  required?: boolean
  orientation?: 'vertical' | 'horizontal' | 'responsive'
  className?: string
  children?: React.ReactNode
  surpressHtmlForInput?: boolean
}

function FormLabel({
  label,
  description,
  required,
  orientation = 'vertical',
  className,
  hidden,
  children,
  surpressHtmlForInput,
  ...restProps
}: LabelProps & React.ComponentProps<typeof Label>) {
  const field = useFieldContext()
  const isTouched = field.state.meta.isTouched
  const errorMessage = (field.state.meta.errors as { message: string }[])?.[0]?.message

  return (
    <FieldGroup>
      <Field className='gap-1.5' orientation={orientation} hidden={hidden}>
        <FieldContent
          className={cn(
            'flex-none',
            orientation === 'vertical' && 'flex-row flex-wrap justify-between',
            !label && !required && !description && 'hidden'
          )}
        >
          {label && (
            <FieldLabel {...restProps} className={cn('gap-0.5 text-base font-semibold', className)}>
              {label}
              {required && <span className='text-destructive'>*</span>}
            </FieldLabel>
          )}
          {surpressHtmlForInput && label && (
            <input type='text' className='sr-only' id={restProps.htmlFor} />
          )}
        </FieldContent>
        <div className='flex flex-1 flex-col gap-1.5'>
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

import type { ActionBtnTrigger, BaseFieldComponentProps, TextFieldConfig } from '~/types/form'
import { useState } from 'react'
import { cn } from '~/lib/utils'
import { FieldWrapper } from '~/compounds/form/shared/field-wrapper'
import { FieldFeedback } from '~/compounds/form/shared/field-feedback'
import { FieldContent } from '~/compounds/form/shared/field-content'
import { Input } from '~/components/input'
import { Icon } from '~/components/icon'
import { Button } from '~/components/button'

export type TextFieldProps = BaseFieldComponentProps &
  Omit<TextFieldConfig & ActionBtnTrigger, 'name' | 'label' | 'description' | 'hide' | 'listeners'>

export const TextField: React.FC<TextFieldProps> = ({
  field,
  label,
  description,
  isInvalid,
  isViewMode,
  required,
  placeholder,
  autoComplete = 'new-password',
  inputProps,
  type = 'text',
  btn,
}) => {
  const [showPassword, setShowPassword] = useState(false)
  const value = (field.state.value ?? '') as string
  const isTypePassword = type === 'password'
  const inputType = isTypePassword && showPassword ? 'text' : type

  return (
    <FieldWrapper fieldName={field.name} label={label} required={required} isViewMode={isViewMode}>
      <FieldContent isViewMode={isViewMode} value={value} name={field.name}>
        <div className={cn('grid gap-2.5', btn && 'grid-cols-[3fr_1fr]')}>
          <div className='relative flex items-center'>
            <Input
              {...inputProps}
              type={inputType}
              id={field.name}
              name={field.name}
              value={value}
              placeholder={placeholder}
              autoComplete={autoComplete}
              onChange={(e) => {
                field.handleChange(e.target.value)
                inputProps?.onChange?.(e)
              }}
              aria-invalid={isInvalid}
              className={cn(isTypePassword && 'pr-9', inputProps?.className)}
            />
            {isTypePassword && (
              <Button
                type='button'
                className='absolute right-1 size-8 text-inherit'
                variant='link'
                onClick={() => setShowPassword((prev) => !prev)}
              >
                <Icon type={showPassword ? 'Ikon Hide' : 'Ikon Detail'} />
              </Button>
            )}
          </div>
          {btn && <Button {...btn} children={btn?.children ?? 'Button'} />}
        </div>
        <FieldFeedback isInvalid={isInvalid} errors={field.state.meta.errors}>
          {description}
        </FieldFeedback>
      </FieldContent>
    </FieldWrapper>
  )
}

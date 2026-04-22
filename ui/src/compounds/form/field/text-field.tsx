import type { BaseFieldComponentProps, TextFieldConfig } from '~/types/form'
import { useState } from 'react'
import { cn } from '~/lib/utils'
import { FieldWrapper } from '~/compounds/form/shared/field-wrapper'
import { FieldFeedback } from '~/compounds/form/shared/field-feedback'
import { FieldContent } from '~/compounds/form/shared/field-content'
import { toast } from '~/components/sonner'
import { Input } from '~/components/input'
import { Icon } from '~/components/icon'
import { Button } from '~/components/button'

export type TextFieldProps = BaseFieldComponentProps &
  Omit<TextFieldConfig, 'name' | 'label' | 'description' | 'hide' | 'listeners'>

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
  inlineButtonProps,
  withCopyText = false,
}) => {
  const [isCopied, setIsCopied] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const value = (field.state.value ?? '') as string
  const isTypePassword = type === 'password'
  const inputType = isTypePassword && showPassword ? 'text' : type

  const handleCopy = () => {
    setIsCopied(true)
    navigator.clipboard.writeText(value)
    toast.success('Teks berhasil disalin!')
    setTimeout(() => {
      setIsCopied(false)
    }, 1500)
  }

  return (
    <FieldWrapper fieldName={field.name} label={label} required={required} isViewMode={isViewMode}>
      <FieldContent isViewMode={isViewMode} value={value} name={field.name}>
        <div
          className={cn(
            'relative flex items-center',
            inlineButtonProps && 'grid-cols-[3fr_1fr] gap-2.5'
          )}
        >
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
            className={cn(
              '[anchor-name:--icon-anchor]',
              isTypePassword && 'pr-9',
              inputProps?.className
            )}
          />
          {!isTypePassword && withCopyText && (
            <Button
              type='button'
              className='top-[anchor(top) absolute right-[anchor(right)] text-inherit [position-anchor:--icon-anchor]'
              size='icon'
              variant='link'
              onClick={handleCopy}
              disabled={isCopied}
            >
              <Icon type={isCopied ? 'Ikon Verif' : 'Ikon Draft'} />
            </Button>
          )}
          {isTypePassword && (
            <Button
              type='button'
              className='top-[anchor(top) absolute right-[anchor(right)] text-inherit [position-anchor:--icon-anchor]'
              variant='link'
              onClick={() => setShowPassword((prev) => !prev)}
            >
              <Icon type={showPassword ? 'Ikon Hide' : 'Ikon Detail'} />
            </Button>
          )}
          {inlineButtonProps && (
            <Button {...inlineButtonProps} children={inlineButtonProps?.children ?? 'Button'} />
          )}
        </div>
        <FieldFeedback isInvalid={isInvalid} errors={field.state.meta.errors}>
          {description}
        </FieldFeedback>
      </FieldContent>
    </FieldWrapper>
  )
}

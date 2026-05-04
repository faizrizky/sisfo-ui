'use client'

import type { BaseFieldComponentProps, TextFieldConfig } from '~/types/form'
import { useState } from 'react'
import { cn } from '~/lib/utils'
import { FieldWrapper } from '~/compounds/form/shared/field-wrapper'
import { FieldFeedback } from '~/compounds/form/shared/field-feedback'
import { FieldContent } from '~/compounds/form/shared/field-content'
import { Tooltip, TooltipContent, TooltipTrigger } from '~/components/tooltip'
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
  previewRender,
  inputProps,
  type = 'text',
  inlineButtonProps,
  withCopyText = false,
  tooltip,
}) => {
  const [isCopied, setIsCopied] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const value = (field.state.value ?? '') as string
  const isTypePassword = type === 'password'
  const inputType = isTypePassword && showPassword ? 'text' : type
  const showCopyText = ['number', 'text'].includes(type) && withCopyText && !!value
  const tooltipContentProps = tooltip && typeof tooltip === 'object' ? tooltip : undefined

  const handleCopy = () => {
    setIsCopied(true)

    navigator.clipboard.writeText(value)
    toast.success('Teks berhasil disalin!')

    setTimeout(() => setIsCopied(false), 1500)
  }

  return (
    <FieldWrapper fieldName={field.name} label={label} required={required} isViewMode={isViewMode}>
      <FieldContent
        isViewMode={isViewMode}
        value={previewRender?.(value) ?? value}
        name={field.name}
      >
        <div className='relative flex items-center gap-2.5'>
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
              'supports-[position-anchor:_--icon-anchor]:[anchor-name:--icon-anchor]',
              (isTypePassword || showCopyText) && 'pr-14',
              inputProps?.className
            )}
          />
          {showCopyText && (
            <div className='flex h-full items-center justify-center gap-2 px-2 supports-[not(position-anchor:_--icon-anchor)]:-ml-12.5 supports-[position-anchor:_--icon-anchor]:absolute supports-[position-anchor:_--icon-anchor]:top-[anchor(top)] supports-[position-anchor:_--icon-anchor]:right-[anchor(right)] supports-[position-anchor:_--icon-anchor]:[position-anchor:--icon-anchor]'>
              <Button
                type='button'
                className='p-0! text-inherit'
                onClick={handleCopy}
                variant={'link'}
                disabled={isCopied}
              >
                <Icon type={isCopied ? 'Ikon Verif' : 'Ikon Draft'} />
              </Button>
              <Tooltip>
                <TooltipTrigger>
                  <Icon type={'Ikon Informasi'} />
                </TooltipTrigger>
                {tooltipContentProps?.children && (
                  <TooltipContent {...tooltipContentProps}>
                    {typeof tooltip === 'string' ? tooltip : tooltipContentProps?.children}
                  </TooltipContent>
                )}
              </Tooltip>
            </div>
          )}
          {isTypePassword && (
            <Button
              type='button'
              className='supports-[position-anchor:_--icon-anchor]:top-[anchor(top) absolute right-0 text-inherit supports-[position-anchor:_--icon-anchor]:right-[anchor(right)] supports-[position-anchor:_--icon-anchor]:[position-anchor:--icon-anchor]'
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

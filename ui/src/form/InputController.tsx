'use client'
import type { InputOption, InputControllerProps, InputProps } from '$/form/type'
import { useCallback, useMemo, useRef } from 'react'
import { User2Icon, X } from 'lucide-react'
import { useStore } from '@tanstack/react-form'
import { Textarea } from '$/ui/textarea'
import { RadioGroup, RadioGroupItem } from '$/ui/radio-group'
import { Label } from '$/ui/label'
import { InputCalendar } from '$/ui/input-calendar'
import { Input } from '$/ui/input'
import { Combobox } from '$/ui/combobox'
import { Checkbox } from '$/ui/checkbox'
import { Avatar, AvatarFallback, AvatarImage } from '$/ui/avatar'
import { cn } from '$/lib/utils'
import { useFieldContext } from '$/hooks/useAppForm'

function InputController<T extends keyof InputControllerProps>({
  type,
  disabled = false,
  ...props
}: { type: T; disabled?: boolean } & InputControllerProps[T]) {
  const isType = useCallback(
    <X extends keyof InputControllerProps>(
      key: X,
      _value: unknown
    ): _value is InputControllerProps[X] => {
      // @ts-expect-error have no overlap
      return key === type
    },
    [type]
  )

  const avatarFile = isType('avatar', props) && 'value' in props ? props.value : undefined

  const memoizeAvatar = useMemo(
    () => (avatarFile ? URL.createObjectURL(avatarFile) : undefined),
    [avatarFile]
  )

  const field = useFieldContext()
  const isSubmitting = useStore(field.form.store, (state) => state.isSubmitting)
  const isDisabled = disabled || isSubmitting
  const avatarRef = useRef<HTMLInputElement | null>(null)

  const isTouched = field.state.meta.isTouched
  const errorMessage = (field.state.meta.errors as { message: string }[])?.[0]?.message
  const hasError = isTouched && !!errorMessage

  if (isType('textarea', props)) {
    const { className, ...rest } = props
    return (
      <Textarea
        {...rest}
        disabled={isDisabled}
        aria-invalid={hasError}
        className={cn('w-full', className)}
      />
    )
  }

  if (isType('radio', props)) {
    const { className, options = [], ...rest } = props
    return (
      <RadioGroup {...rest} disabled={isDisabled} className={cn('w-full', className)}>
        {options?.map((item: InputOption, index: number) => (
          <div className='flex items-center gap-2' key={`${field.name}[${index}]`}>
            <RadioGroupItem
              value={item.value}
              id={`${field.name}[${index}]`}
              aria-invalid={hasError}
            />
            <Label htmlFor={`${field.name}[${index}]`} className='text-base font-normal'>
              {item.label}
            </Label>
          </div>
        ))}
      </RadioGroup>
    )
  }

  if (isType('select', props)) {
    const { className, items = [], ...rest } = props
    return (
      <Combobox
        {...rest}
        // Default might be empty string for parent-form
        // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
        command={{ defaultValue: rest.selected || '-', ...rest.command }}
        popoverTrigger={{
          ...props.popoverTrigger,
          'aria-invalid': hasError,
          disabled: isDisabled,
        }}
        items={items}
        className={cn('w-full', className)}
      />
    )
  }

  if (isType('date', props)) {
    const { className, disabledDate, ...rest } = props
    return (
      <InputCalendar
        {...rest}
        mode='single'
        disabled={isDisabled}
        aria-invalid={hasError}
        className={cn('w-full', className)}
        disabledDate={disabledDate}
      />
    )
  }

  if (isType('date-multiple', props)) {
    const { className, disabledDate, ...rest } = props
    return (
      <InputCalendar
        {...rest}
        mode='multiple'
        disabled={isDisabled}
        aria-invalid={hasError}
        className={cn('w-full', className)}
        disabledDate={disabledDate}
      />
    )
  }

  if (isType('date-range', props)) {
    const { className, disabledDate, ...rest } = props
    return (
      <InputCalendar
        {...rest}
        mode='range'
        disabled={isDisabled}
        aria-invalid={hasError}
        className={cn('w-full', className)}
        disabledDate={disabledDate}
      />
    )
  }

  if (isType('checkbox', props)) {
    const { checked, onCheckedChange, className, options = [], ...rest } = props
    return (
      <div className={cn(className)}>
        {options?.map((item: InputOption, index: number) => (
          <div className='flex items-center gap-2' key={`${field.name}${index}`}>
            <Checkbox
              {...rest}
              value={item.value}
              id={`${field.name}[${index}]`}
              name={`${field.name}[${index}]`}
              aria-invalid={hasError}
              disabled={isDisabled}
              checked={checked?.some((val) => val === item.value)}
              onCheckedChange={() => {
                if (checked?.includes(item.value)) {
                  onCheckedChange?.(checked?.filter((val) => val !== item.value))
                } else {
                  onCheckedChange?.([...(checked ?? []), item.value])
                }
              }}
            />
            <Label htmlFor={`${field.name}[${index}]`} className='text-base font-normal'>
              {item.label}
            </Label>
          </div>
        ))}
      </div>
    )
  }

  if (isType('avatar', props)) {
    const {
      onChange,
      className,
      id,
      name,
      accept = 'image/png,image/jpg,image/jpeg',
      placeholder = <User2Icon className='h-5/12 w-5/12 opacity-50' />,
      description,
    } = props
    return (
      <div>
        <div className={cn('group relative h-[100px] w-[100px]', className?.wrapper)}>
          <Avatar
            className={cn(
              'h-full w-full cursor-pointer',
              {
                'border-destructive border': hasError,
              },
              {
                'cursor-default opacity-50': isDisabled,
              }
            )}
            onClick={() => !isDisabled && avatarRef?.current?.click()}
          >
            <AvatarImage src={memoizeAvatar} alt='avatar' className='object-cover object-center' />
            <AvatarFallback className={className?.placeholder}>{placeholder}</AvatarFallback>
          </Avatar>

          <button
            className={cn(
              'absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-black/60 opacity-0 group-hover:opacity-100',
              { hidden: !memoizeAvatar || isDisabled }
            )}
            type='button'
            onClick={() => {
              onChange?.(null)
              if (avatarRef?.current?.value) avatarRef.current.value = ''
            }}
          >
            <X className='text-white opacity-100' />
          </button>
        </div>
        {description && <div>{description}</div>}

        <Input
          id={id}
          name={name}
          type='file'
          hidden
          onChange={(e) => onChange?.(e.target.files?.[0] ?? null)}
          multiple={false}
          accept={accept}
          ref={avatarRef}
        />
      </div>
    )
  }

  const { className, ...rest } = props as InputProps
  return (
    <Input
      {...rest}
      type={type}
      disabled={isDisabled}
      aria-invalid={hasError}
      className={cn('w-full', className)}
    />
  )
}

export default InputController

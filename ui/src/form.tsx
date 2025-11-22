import type { OnSelectHandler } from 'react-day-picker'
import type { useForm } from '@tanstack/react-form'
import type { DatePickerProps } from './datepicker'
import { Fragment } from 'react/jsx-runtime'
import { Plus, X } from 'lucide-react'
import { default as dayjs } from 'dayjs'
import { Textarea } from './textarea'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select'
import { RadioGroup, RadioGroupItem } from './radio-group'
import { cn, without, omit } from './lib/utils'
import { Input } from './input'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from './field'
import { DatePicker } from './datepicker'
import { Combobox } from './combobox'
import { Checkbox } from './checkbox'
import { Button } from './button'

type ExcludeStringAnd<T> = T extends string ? (string extends T ? never : T) : T

type FormFieldType =
  | Exclude<ExcludeStringAnd<React.HTMLInputTypeAttribute>, keyof FormFieldElevated>
  | keyof FormFieldElevated

type FormFieldExtendedType<T extends FormFieldType> = T extends keyof FormFieldElevated
  ? FormFieldElevated[T]
  : React.ComponentProps<'input'>

type FormFieldUnion = {
  [K in FormFieldType]: FormFields<K> & FormFieldExtendedType<K>
}[FormFieldType]

interface FormFieldElevated {
  combobox: Partial<React.ComponentProps<typeof Combobox>> & {
    placeholder?: React.ReactNode
  }
  select: Partial<React.ComponentProps<typeof SelectValue>> &
    Pick<React.ComponentProps<typeof Select>, 'onValueChange'>
  checkbox: Omit<Partial<React.ComponentProps<typeof Checkbox>>, 'type'>
  radio: Partial<React.ComponentProps<typeof RadioGroup>>
  text: Partial<React.ComponentProps<typeof Input>>
  calendar: Omit<Partial<DatePickerProps<'single'>>, 'required'> & {
    placeholder?: React.ReactNode
  }
  textarea: Partial<React.ComponentProps<typeof Textarea>>
}

interface FormFieldFieldOption {
  value: string
  label: string
}

interface FormFields<T extends FormFieldType = 'text'> {
  type: T
  name: string
  label: string
  hide?: boolean
  description?: string
  listeners?: Parameters<ReturnType<typeof useForm>['Field']>[0]['listeners']
  options?: FormFieldFieldOption[]
  required?: boolean
}

interface FormFieldProps<F> extends Pick<FormResolverConfig, 'config'> {
  form: F
  groups: {
    title?: string
    fields?: FormFieldUnion[]
    table?: {
      name: string
      fields: FormFieldUnion[]
    }
  }[]
  /**
   * Field column not a table column
   *
   * @deprecated Now use container queries instead media queries
   */
  column?: number
  submit?: React.ComponentProps<typeof Button>
  cancel?: React.ComponentProps<typeof Button>
}

interface FormResolverConfig {
  config?: { invalidFieldset?: boolean }
  options?: FormFieldFieldOption[]
  style?: React.CSSProperties
}

interface FormResolverProps {
  type: string
  label: string
  description?: string
  field: Parameters<Parameters<ReturnType<typeof useForm>['Field']>[0]['children']>[0]
  isInvalid: boolean
  required?: boolean
}

interface FormResolverWrapperProps {
  value?: string | string[]
  name?: string
  isViewMode?: boolean
  children: React.ReactNode
}

function FormResolverWrapper({
  isViewMode = false,
  name = '',
  value = '',
  children,
}: FormResolverWrapperProps) {
  return isViewMode ? (
    <p id={name} className='wrap-anywhere'>
      {value || '-'}
    </p>
  ) : (
    children
  )
}

function FormResolver({
  label,
  description,
  field,
  isInvalid,
  //
  config,
  options,
  required,
  isViewMode = false,
  //
  ...rest
}: FormResolverProps & FormResolverConfig & { isViewMode?: boolean }) {
  const props = rest as React.ComponentProps<'input'>
  const value = (field.state.value ?? '') as string
  const fieldProps = {
    'data-invalid': config?.invalidFieldset ? isInvalid : void 0,
    className: cn(
      '*:first:cursor-default *:first:gap-0.5 *:first:select-none *:text-left',
      'in-data-[form-preview=true]:md:@min-[1080px]/field-group:items-start',
      'in-data-[form-preview=true]:md:@min-[1080px]/field-group:gap-x-6',
      'in-data-[form-preview=true]:md:@min-[1080px]/field-group:grid',
      'in-data-[form-preview=true]:md:@min-[1080px]/field-group:grid-cols-[223px_1fr]'
    ),
  }

  const isType = <T extends FormFieldType, E extends { type: string }>(
    _type: T,
    _props: E
  ): _props is E & FormFieldExtendedType<T> => {
    return _props?.type === _type
  }

  // prettier-ignore
  const ArteriskElement = (
    required && !isViewMode ? <span className='text-destructive in-[table]:sr-only'>*</span> : null
  )

  if (isType('combobox', rest)) {
    const props = omit(rest, ['type'])

    return (
      <Field {...fieldProps}>
        <FieldLabel htmlFor={field.name}>
          {label}
          {ArteriskElement}
        </FieldLabel>
        <FormResolverWrapper
          {...{ isViewMode }}
          name={field.name}
          value={options?.find((opt) => opt.value === value)?.label}
        >
          <Combobox
            {...props}
            command={{ defaultValue: value || '-' }}
            popoverTrigger={{
              id: field.name,
              'aria-invalid': isInvalid,
              children: props?.placeholder,
            }}
            items={options ?? []}
            selected={value}
            onSelect={(val) => {
              field.handleChange(val)
              props.onSelect?.(val)
            }}
          />
          {isInvalid ? (
            <FieldError errors={field.state.meta.errors} />
          ) : (
            <FieldDescription>{description}</FieldDescription>
          )}
        </FormResolverWrapper>
      </Field>
    )
  }

  if (isType('select', rest)) {
    const { onValueChange, ...props } = omit(rest, ['type'])

    return (
      <Field {...fieldProps}>
        <FieldLabel htmlFor={field.name}>
          {label}
          {ArteriskElement}
        </FieldLabel>
        <FormResolverWrapper
          {...{ isViewMode }}
          name={field.name}
          value={options?.find((opt) => opt.value === value)?.label}
        >
          <Select
            name={field.name}
            value={value}
            onValueChange={(val) => {
              field.handleChange(val)
              onValueChange?.(val)
            }}
          >
            <SelectTrigger id={field.name} aria-invalid={isInvalid}>
              <SelectValue {...props} placeholder={props.placeholder ?? 'Select item...'} />
            </SelectTrigger>
            <SelectContent>
              {options?.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {isInvalid ? (
            <FieldError errors={field.state.meta.errors} />
          ) : (
            <FieldDescription>{description}</FieldDescription>
          )}
        </FormResolverWrapper>
      </Field>
    )
  }

  if (isType('checkbox', rest)) {
    const props = omit(rest, ['type'])
    const defaultValue = Array.isArray(value)
      ? value
          .map((val) => options?.find((opt) => opt.value === val)?.label)
          .filter(Boolean)
          .join(', ')
      : ''

    return (
      <Field {...fieldProps}>
        <FieldTitle>
          {label}
          {ArteriskElement}
        </FieldTitle>
        <FormResolverWrapper {...{ isViewMode }} name={field.name} value={defaultValue}>
          <FieldGroup className='gap-1.5'>
            {options?.map((option, index) => (
              <Field key={option.value} orientation='horizontal'>
                <Checkbox
                  {...props}
                  id={`${field.name}[${index}]`}
                  name={field.name}
                  aria-invalid={isInvalid}
                  checked={value.includes(option.value)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      field.pushValue(option.value as never)
                    } else {
                      const index = value.indexOf(option.value)
                      if (index > -1) {
                        field.removeValue(index)
                      }
                    }
                    props.onCheckedChange?.(checked)
                  }}
                />
                <FieldLabel htmlFor={`${field.name}[${index}]`} className='font-normal'>
                  {option.label}
                </FieldLabel>
              </Field>
            ))}
          </FieldGroup>
          {isInvalid ? (
            <FieldError errors={field.state.meta.errors} />
          ) : (
            <FieldDescription>{description}</FieldDescription>
          )}
        </FormResolverWrapper>
      </Field>
    )
  }

  if (isType('radio', rest)) {
    const props = omit(rest, ['type'])

    return (
      <Field {...fieldProps}>
        <FieldTitle>
          {label}
          {ArteriskElement}
        </FieldTitle>
        <FormResolverWrapper
          {...{ isViewMode }}
          name={field.name}
          value={options?.find((opt) => opt.value === value)?.label}
        >
          <RadioGroup
            {...props}
            name={field.name}
            value={value}
            onValueChange={(val) => {
              field.handleChange(val)
              props.onValueChange?.(val)
            }}
          >
            {options?.map((option, index) => (
              <Fragment key={option.value}>
                <Field {...fieldProps} orientation='horizontal'>
                  <RadioGroupItem
                    value={option.value}
                    aria-invalid={isInvalid}
                    id={`${field.name}[${index}]`}
                  />
                  <FieldLabel htmlFor={`${field.name}[${index}]`} className='font-normal'>
                    {option.label}
                  </FieldLabel>
                </Field>
              </Fragment>
            ))}
          </RadioGroup>
          {isInvalid ? (
            <FieldError errors={field.state.meta.errors} />
          ) : (
            <FieldDescription>{description}</FieldDescription>
          )}
        </FormResolverWrapper>
      </Field>
    )
  }

  if (isType('calendar', rest)) {
    const { onSelect, selected, popoverTrigger, defaultMonth, ...props } = rest
    const rawValue = (field.state.value ?? selected) as typeof selected
    const formatValue = rawValue instanceof Date ? dayjs(rawValue).format('DD MMMM YYYY') : rawValue

    return (
      <Field {...fieldProps}>
        <FieldLabel htmlFor={field.name}>
          {label}
          {ArteriskElement}
        </FieldLabel>
        <FormResolverWrapper {...{ value: formatValue, isViewMode }} name={field.name}>
          <DatePicker
            {...props}
            mode='single'
            popoverTrigger={{
              children: props?.placeholder,
              ...popoverTrigger,
              id: field.name,
              'aria-invalid': isInvalid,
            }}
            selected={rawValue}
            onSelect={(
              ...[selected, triggerDate, modifiers, e]: Parameters<OnSelectHandler<typeof rawValue>>
            ) => {
              field.handleChange(selected)
              onSelect?.(selected, triggerDate, modifiers, e)
            }}
            defaultMonth={defaultMonth ?? rawValue ?? new Date()}
          />
          {isInvalid ? (
            <FieldError errors={field.state.meta.errors} />
          ) : (
            <FieldDescription>{description}</FieldDescription>
          )}
        </FormResolverWrapper>
      </Field>
    )
  }

  if (isType('textarea', rest)) {
    const { onChange, className, ...props } = rest
    return (
      <Field {...fieldProps}>
        <FieldLabel htmlFor={field.name}>
          {label}
          {ArteriskElement}
        </FieldLabel>
        <FormResolverWrapper {...{ value, isViewMode }} name={field.name}>
          <Textarea
            {...props}
            value={value}
            onChange={(e) => {
              field.handleChange(e.target.value)
              onChange?.(e)
            }}
            id={field.name}
            name={field.name}
            aria-invalid={isInvalid}
            className={cn('min-h-[221px]', className)}
          />
          {isInvalid ? (
            <FieldError errors={field.state.meta.errors} />
          ) : (
            <FieldDescription>{description}</FieldDescription>
          )}
        </FormResolverWrapper>
      </Field>
    )
  }

  return (
    <Field {...fieldProps}>
      <FieldLabel htmlFor={field.name}>
        {label}
        {ArteriskElement}
      </FieldLabel>
      <FormResolverWrapper {...{ value, isViewMode }} name={field.name}>
        <Input
          autoComplete='new-password'
          {...props}
          value={value}
          onChange={(e) => {
            field.handleChange(e.target.value)
            props.onChange?.(e)
          }}
          id={field.name}
          name={field.name}
          aria-invalid={isInvalid}
        />
        {isInvalid ? (
          <FieldError errors={field.state.meta.errors} />
        ) : (
          <FieldDescription>{description}</FieldDescription>
        )}
      </FormResolverWrapper>
    </Field>
  )
}

function FormField<X>({
  form: _form,
  groups,
  submit,
  cancel,
  config,
  ...props
}: FormFieldProps<X> & React.ComponentProps<'form'>) {
  const form = _form as unknown as ReturnType<typeof useForm>
  const isViewMode = !props.onSubmit || !form.options.validators
  const isEditMode = !isViewMode
  const Tagname = isViewMode ? ('div' as 'form') : 'form'

  return (
    <Tagname {...props}>
      <FieldGroup>
        {groups
          .map((group) => ({
            ...group,
            fields: (group.fields ?? [])
              .filter(({ hide = false }) => !hide)
              .map(({ hide: _, ...item }) => ({ ...item })),
          }))
          .map(({ title, fields = [], table }, index) => (
            <FieldGroup key={index} className={table ? 'overflow-x-auto' : void 0}>
              <FieldSet>
                {title ? (
                  <>
                    <FieldLegend className='sticky left-0 w-fit'>{title}</FieldLegend>
                    <FieldSeparator />
                  </>
                ) : (
                  <FieldLegend className='sr-only'>{`unassigned-name-${index + 1}`}</FieldLegend>
                )}
                {table ? (
                  <form.Field name={table.name} mode='array'>
                    {(field) => {
                      const emptyState = table.fields.reduce(
                        (a, { type, name }) => {
                          a[name] = type === 'checkbox' ? [] : ''
                          return a
                        },
                        {} as Record<string, string | string[]>
                      )

                      if (!Array.isArray(field.state.value)) {
                        console.warn(`Invalid name: "${field.name}" was not found`)
                        return null
                      }

                      return (
                        <div>
                          <Table className='overflow-hidden rounded-sm'>
                            <TableHeader>
                              <TableRow className='bg-secondary'>
                                <TableHead className='w-20 max-w-20 min-w-20'>No.</TableHead>
                                {table.fields.map((item) => (
                                  <TableHead key={item.name} className='min-w-50 pl-0'>
                                    {item.label}
                                  </TableHead>
                                ))}
                                {isEditMode && (
                                  <TableHead className='w-25 max-w-25 min-w-25'>Action</TableHead>
                                )}
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {!field.state.value.length && isViewMode ? (
                                <TableRow>
                                  <TableCell
                                    className='text-center'
                                    colSpan={table.fields.length + 1}
                                  >
                                    Belum ada data
                                  </TableCell>
                                </TableRow>
                              ) : (
                                field.state.value.map((_, i) => (
                                  <TableRow key={i}>
                                    <TableCell className='max-w-16 align-top'>
                                      <div
                                        className={cn(
                                          'flex items-center',
                                          isEditMode ? 'h-14' : 'mt-2'
                                        )}
                                      >
                                        {i + 1}
                                      </div>
                                    </TableCell>
                                    {table.fields.map(
                                      ({
                                        type,
                                        name,
                                        listeners,
                                        required = false,
                                        options = [],
                                        ...fieldProps
                                      }) => (
                                        <TableCell
                                          key={name}
                                          className='min-w-50 align-top not-first:pl-0'
                                        >
                                          <form.Field
                                            key={i}
                                            name={`${field.name}[${i}].${name}`}
                                            listeners={listeners as never}
                                          >
                                            {(subfield) => (
                                              <FormResolver
                                                {...without(fieldProps, ['label', 'description'])}
                                                {...{ type, options, required, isViewMode }}
                                                field={subfield as never}
                                                isInvalid={
                                                  subfield.state.meta.isTouched &&
                                                  !subfield.state.meta.isValid
                                                }
                                              />
                                            )}
                                          </form.Field>
                                        </TableCell>
                                      )
                                    )}
                                    {isEditMode && (
                                      <TableCell className='pt-4 align-top'>
                                        <Button
                                          type='button'
                                          size='icon'
                                          variant='destructive'
                                          onClick={() => field.removeValue(i)}
                                          className='cursor-pointer'
                                        >
                                          <X />
                                        </Button>
                                      </TableCell>
                                    )}
                                  </TableRow>
                                ))
                              )}
                            </TableBody>
                          </Table>
                          <FieldError errors={field.state.meta.errors} className='mt-3' />
                          {isEditMode && (
                            <Button
                              type='button'
                              variant='secondary'
                              className='sticky left-1 mt-4 ml-1 w-fit'
                              onClick={() => field.pushValue(emptyState as never)}
                            >
                              <Plus /> Add
                            </Button>
                          )}
                        </div>
                      )
                    }}
                  </form.Field>
                ) : (
                  <Field
                    data-form-preview={isViewMode}
                    className='grid grid-cols-2 gap-6 @max-[555px]/field-group:grid-cols-1 @min-[555px]/field-group:grid-flow-col'
                    style={{
                      gridTemplateRows: `repeat(${Math.ceil(fields.length / 2)},auto)`,
                    }}
                  >
                    {fields.map(
                      ({
                        type,
                        name,
                        listeners,
                        options = [],
                        required = false,
                        ...fieldProps
                      }) => (
                        <form.Field key={name} listeners={listeners as never} name={name}>
                          {(field) => (
                            <FormResolver
                              {...fieldProps}
                              {...{ type, config, options, required, isViewMode }}
                              field={field as never}
                              isInvalid={field.state.meta.isTouched && !field.state.meta.isValid}
                            />
                          )}
                        </form.Field>
                      )
                    )}
                  </Field>
                )}
              </FieldSet>
            </FieldGroup>
          ))}
        {isEditMode && (
          <Field orientation='horizontal' className='flex justify-end'>
            <Button
              {...submit}
              className={cn('bg-black text-white hover:bg-black/80', submit?.className)}
              type='submit'
            >
              {submit?.children ?? 'Simpan'}
            </Button>
            <Button {...cancel} variant='outline' type='button'>
              {cancel?.children ?? 'Batal'}
            </Button>
          </Field>
        )}
      </FieldGroup>
    </Tagname>
  )
}

export { FormField }

import type { AnyFormApi, useForm } from '@tanstack/react-form'
import { Fragment } from 'react/jsx-runtime'
import { Plus, X } from 'lucide-react'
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

interface FormFieldProps<F extends AnyFormApi>
  extends React.ComponentProps<'form'>,
    Pick<FormResolverConfig, 'config'> {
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

function FormResolver({
  label,
  description,
  field,
  isInvalid,
  //
  config,
  options,
  style,
  required,
  //
  ...rest
}: FormResolverProps & FormResolverConfig) {
  const props = rest as React.ComponentProps<'input'>
  const value = (field.state.value ?? '') as string
  const fieldProps = {
    'data-invalid': config?.invalidFieldset ? isInvalid : void 0,
    style,
  }

  const isType = <T extends FormFieldType, E extends { type: string }>(
    _type: T,
    _props: E
  ): _props is E & FormFieldExtendedType<T> => {
    return _props?.type === _type
  }

  if (isType('combobox', rest)) {
    const props = omit(rest, ['type'])

    return (
      <Field {...fieldProps}>
        <FieldLabel htmlFor={field.name} className='gap-0.5'>
          {label} {required && <span className='text-destructive'>*</span>}
        </FieldLabel>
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
      </Field>
    )
  }

  if (isType('select', rest)) {
    const { onValueChange, ...props } = omit(rest, ['type'])

    return (
      <Field {...fieldProps}>
        <FieldLabel htmlFor={field.name} className='gap-0.5'>
          {label} {required && <span className='text-destructive'>*</span>}
        </FieldLabel>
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
      </Field>
    )
  }

  if (isType('checkbox', rest)) {
    const props = omit(rest, ['type'])

    return (
      <Field {...fieldProps}>
        <FieldTitle className='gap-0.5'>
          {label} {required && <span className='text-destructive'>*</span>}
        </FieldTitle>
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
      </Field>
    )
  }

  if (isType('radio', rest)) {
    const props = omit(rest, ['type'])

    return (
      <Field {...fieldProps}>
        <FieldTitle className='gap-0.5'>
          {label} {required && <span className='text-destructive'>*</span>}
        </FieldTitle>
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
      </Field>
    )
  }

  return (
    <Field {...fieldProps}>
      <FieldLabel htmlFor={field.name} className='gap-0.5'>
        {label} {required && <span className='text-destructive'>*</span>}
      </FieldLabel>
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
    </Field>
  )
}

function FormField<X extends AnyFormApi>({
  form: _form,
  groups,
  submit,
  cancel,
  config,
  column = 2,
  ...props
}: FormFieldProps<X>) {
  const form = _form as unknown as ReturnType<typeof useForm>

  return (
    <form {...props}>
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
                    <FieldLegend className='sticky left-0 w-fit font-semibold data-[variant=legend]:text-xl'>
                      {title}
                    </FieldLegend>
                    <FieldSeparator className='my-0 h-5' />
                  </>
                ) : (
                  <FieldLegend className='sr-only'>{`unassigned-name-${index + 1}`}</FieldLegend>
                )}
                {table ? (
                  <form.Field name={table.name} mode='array'>
                    {(field) => {
                      const data = field.state.value as Record<string, string>[]
                      const emptyState = table.fields
                        .map((item) => item.name)
                        .reduce((a, c) => {
                          // @ts-expect-error Not a key
                          a[c] = ''
                          return a
                        }, {})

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
                                <TableHead className='w-25 max-w-25 min-w-25'>Action</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {data.map((_, i) => (
                                <TableRow key={i}>
                                  <TableCell className='max-w-16'>{i + 1}</TableCell>
                                  {table.fields.map(
                                    ({ type, name, listeners, options = [], ...fieldProps }) => (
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
                                              {...{ type, options }}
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
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                          <FieldError errors={field.state.meta.errors} className='mt-3' />
                          <Button
                            type='button'
                            variant='secondary'
                            className='sticky left-1 mt-4 ml-1 w-fit'
                            onClick={() => field.pushValue(emptyState as never)}
                          >
                            <Plus /> Add
                          </Button>
                        </div>
                      )
                    }}
                  </form.Field>
                ) : (
                  <Field
                    className='grid gap-6 max-lg:grid-cols-1! lg:grid-flow-col'
                    style={{
                      gridTemplateColumns: `repeat(${column},1fr)`,
                      gridTemplateRows: `repeat(${Math.ceil(fields.length / column)},auto)`,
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
                              {...{ type, config, options }}
                              field={field as never}
                              isInvalid={field.state.meta.isTouched && !field.state.meta.isValid}
                              required={required}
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
      </FieldGroup>
    </form>
  )
}

export { FormField }

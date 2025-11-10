import type { AnyFormApi, useForm } from '@tanstack/react-form'
import { Fragment } from 'react/jsx-runtime'
import { Plus, X } from 'lucide-react'
import { cn, without, omit } from '$/lib/utils'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '$/components/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '$/components/select'
import { RadioGroup, RadioGroupItem } from '$/components/radio-group'
import { Input } from '$/components/input'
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
} from '$/components/field'
import { Combobox } from '$/components/combobox'
import { Checkbox } from '$/components/checkbox'
import { Button } from '$/components/button'

type ExcludeStringAnd<T> = T extends string ? (string extends T ? never : T) : T

type FormFieldType =
  | Exclude<ExcludeStringAnd<React.HTMLInputTypeAttribute>, keyof FormFieldElevated>
  | keyof FormFieldElevated

type FormFieldExtendedType<T extends FormFieldType> = T extends keyof FormFieldElevated
  ? FormFieldElevated[T]
  : Record<string, unknown>

interface FormFieldElevated {
  combobox: React.ComponentProps<typeof Combobox>
  select: React.ComponentProps<typeof SelectValue>
  checkbox: React.ComponentProps<typeof Checkbox>
  radio: React.ComponentProps<typeof RadioGroup>
  text: React.ComponentProps<typeof Input>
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
}
interface FormFieldProps<T extends FormFieldType, F extends AnyFormApi>
  extends React.ComponentProps<'form'>,
    Pick<FormResolverConfig, 'config'> {
  form: F
  groups: {
    title?: string
    fields?: (FormFields<T> & FormFieldExtendedType<T>)[]
    table?: {
      name: string
      fields: (FormFields<T> & FormFieldExtendedType<T>)[]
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
  //
  ...rest
}: FormResolverProps & FormResolverConfig) {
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
        <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
        <Combobox
          {...props}
          command={{ defaultValue: value || '-' }}
          popoverTrigger={{
            id: field.name,
            'aria-invalid': isInvalid,
          }}
          items={options ?? []}
          selected={value}
          onSelect={(val) => field.handleChange(val)}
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
    const props = omit(rest, ['type'])

    return (
      <Field {...fieldProps}>
        <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
        <Select name={field.name} value={value} onValueChange={(val) => field.handleChange(val)}>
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
        <FieldTitle>{label}</FieldTitle>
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
        <FieldTitle>{label}</FieldTitle>
        <RadioGroup
          {...props}
          name={field.name}
          value={value}
          onValueChange={(val) => field.handleChange(val)}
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
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      <Input
        autoComplete='new-password'
        {...rest}
        value={value}
        onChange={(e) => field.handleChange(e.target.value)}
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

function FormField<T extends FormFieldType, X extends AnyFormApi>({
  form: _form,
  groups,
  submit,
  cancel,
  config,
  column = 2,
  ...props
}: FormFieldProps<T, X>) {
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
                                              name={subfield.name}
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
                    {fields.map(({ type, name, listeners, options = [], ...fieldProps }) => (
                      <form.Field key={name} listeners={listeners as never} name={name}>
                        {(field) => (
                          <FormResolver
                            {...fieldProps}
                            {...{ type, config, options }}
                            field={field as never}
                            isInvalid={field.state.meta.isTouched && !field.state.meta.isValid}
                          />
                        )}
                      </form.Field>
                    ))}
                  </Field>
                )}
              </FieldSet>
            </FieldGroup>
          ))}
        <Field orientation='horizontal' className='flex'>
          <Button
            {...submit}
            className={cn('bg-black text-white hover:bg-black/80', submit?.className)}
            type='submit'
          >
            {submit?.children ?? 'Submit'}
          </Button>
          <Button {...cancel} variant='outline' type='button'>
            {cancel?.children ?? 'Cancel'}
          </Button>
        </Field>
      </FieldGroup>
    </form>
  )
}

export { FormField }

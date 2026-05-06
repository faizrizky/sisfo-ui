import type { FieldConfig } from '~/types/form'
import type { ButtonProps } from '~/components/button'
import type { useForm } from '@tanstack/react-form'
import { useMemo } from 'react'
import { Plus, X } from 'lucide-react'
import { cn } from '~/lib/utils'
import { FORM_CONSTANTS, TABLE_STYLES } from '~/constants'
import { FormResolver } from '~/compounds/form/form-resolver'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '~/components/table'
import { FieldError } from '~/components/field'
import { Button } from '~/components/button'

interface FormTableProps {
  form: ReturnType<typeof useForm>
  tableName: string
  fields: FieldConfig[]
  isViewMode: boolean
  isEditMode: boolean
  addButtonProps?: ButtonProps
  removeActionProps?: ButtonProps
}

export const FormTable: React.FC<FormTableProps> = ({
  form,
  tableName,
  fields,
  isViewMode,
  isEditMode,
  addButtonProps,
  removeActionProps,
}) => {
  const emptyState = useMemo(
    () =>
      fields.reduce(
        (acc, { type, name }) => {
          acc[name] = type === 'checkbox' ? [] : ''
          return acc
        },
        {} as Record<string, string | string[]>
      ),
    [fields]
  )

  return (
    <form.Field name={tableName} mode='array'>
      {(field) => {
        if (!Array.isArray(field.state.value)) {
          console.error(`Field "${field.name}" must be an array for table rendering`)
          return (
            <FieldError
              errors={[{ message: `Configuration error: "${field.name}" must be an array field` }]}
            />
          )
        }

        return (
          <>
            <Table className='overflow-hidden rounded-sm'>
              <TableHeader>
                <TableRow className='bg-secondary'>
                  <TableHead className={TABLE_STYLES.NUMBER_COLUMN}>No.</TableHead>
                  {fields.map((fieldConfig) =>
                    fieldConfig.hide ? null : (
                      <TableHead
                        key={fieldConfig.name}
                        className={cn(TABLE_STYLES.CELL_MIN_WIDTH, 'pl-0')}
                      >
                        {fieldConfig.label}
                      </TableHead>
                    )
                  )}
                  {isEditMode && !removeActionProps?.hidden && (
                    <TableHead className={TABLE_STYLES.ACTION_COLUMN}>Action</TableHead>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {!field.state.value.length && isViewMode ? (
                  <TableRow>
                    <TableCell
                      className='text-center'
                      colSpan={fields.length + (isEditMode ? 2 : 1)}
                    >
                      {FORM_CONSTANTS.EMPTY_STATE_TEXT}
                    </TableCell>
                  </TableRow>
                ) : (
                  field.state.value.map((_, rowIndex) => (
                    <TableRow key={rowIndex}>
                      <TableCell className={cn('max-w-16', isEditMode && 'align-top')}>
                        <div className={cn('flex items-center', isEditMode ? 'h-10' : '')}>
                          {rowIndex + 1}
                        </div>
                      </TableCell>
                      {fields.map((fieldConfig) =>
                        fieldConfig.hide ? null : (
                          <TableCell
                            key={fieldConfig.name}
                            className={cn(
                              TABLE_STYLES.CELL_MIN_WIDTH,
                              'not-first:pl-0',
                              isEditMode && 'align-top'
                            )}
                          >
                            <form.Field
                              key={rowIndex}
                              name={`${field.name}[${rowIndex}].${fieldConfig.name}`}
                              listeners={fieldConfig.listeners}
                            >
                              {(subfield) => (
                                <FormResolver
                                  field={subfield}
                                  config={fieldConfig}
                                  isViewMode={isViewMode}
                                />
                              )}
                            </form.Field>
                          </TableCell>
                        )
                      )}
                      {isEditMode && !removeActionProps?.hidden && (
                        <TableCell className='pt-2.5 align-top'>
                          <Button
                            {...removeActionProps}
                            type='button'
                            size={removeActionProps?.size ?? 'icon'}
                            variant={removeActionProps?.variant ?? 'outline-destructive'}
                            onClick={(e) => {
                              removeActionProps?.onClick?.(e)

                              if (!e.defaultPrevented) {
                                field.removeValue(rowIndex)
                              }
                            }}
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
                {...addButtonProps}
                type='button'
                variant={addButtonProps?.variant ?? 'secondary'}
                className={cn('sticky left-1 mt-4 mb-1 ml-1 w-fit', addButtonProps?.className)}
                onClick={(e) => {
                  addButtonProps?.onClick?.(e)

                  if (!e.defaultPrevented) {
                    field.pushValue(emptyState as never)
                  }
                }}
              >
                <Plus /> {addButtonProps?.children ?? FORM_CONSTANTS.ADD_BUTTON_TEXT}
              </Button>
            )}
          </>
        )
      }}
    </form.Field>
  )
}

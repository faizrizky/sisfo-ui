import type { useForm } from '@tanstack/react-form'
import type { FieldConfig } from './types'
import { useMemo } from 'react'
import { Plus, X } from 'lucide-react'
import { FormResolver } from './form-resolver'
import { FORM_CONSTANTS, TABLE_STYLES } from './constants'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../table'
import { cn } from '../lib/utils'
import { FieldError } from '../field'
import { Button } from '../button'

interface FormTableProps {
  form: ReturnType<typeof useForm>
  tableName: string
  fields: FieldConfig[]
  isViewMode: boolean
  isEditMode: boolean
}

export const FormTable: React.FC<FormTableProps> = ({
  form,
  tableName,
  fields,
  isViewMode,
  isEditMode,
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
                  {fields.map((fieldConfig) => (
                    <TableHead
                      key={fieldConfig.name}
                      className={cn(TABLE_STYLES.CELL_MIN_WIDTH, 'pl-0')}
                    >
                      {fieldConfig.label}
                    </TableHead>
                  ))}
                  {isEditMode && (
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
                      <TableCell className='max-w-16 align-top'>
                        <div className={cn('flex items-center', isEditMode ? 'h-14' : 'mt-2')}>
                          {rowIndex + 1}
                        </div>
                      </TableCell>
                      {fields.map((fieldConfig) => (
                        <TableCell
                          key={fieldConfig.name}
                          className={cn(TABLE_STYLES.CELL_MIN_WIDTH, 'align-top not-first:pl-0')}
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
                      ))}
                      {isEditMode && (
                        <TableCell className='pt-4 align-top'>
                          <Button
                            type='button'
                            size='icon'
                            variant='destructive'
                            onClick={() => field.removeValue(rowIndex)}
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
                <Plus /> {FORM_CONSTANTS.ADD_BUTTON_TEXT}
              </Button>
            )}
          </>
        )
      }}
    </form.Field>
  )
}

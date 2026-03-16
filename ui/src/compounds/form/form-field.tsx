import type { FormFieldProps, FormGroup } from '~/types/form'
import type { useForm } from '@tanstack/react-form'
import { cn, omit } from '~/lib/utils'
import { FORM_CONSTANTS } from '~/constants'
import { useFormMode } from '~/compounds/form/partials/hooks'
import { FormTable } from '~/compounds/form/form-table'
import { FormFieldGroup } from '~/compounds/form/form-grup'
import { Spinner } from '~/components/spinner'
import { ModalCancelForm } from '~/components/modal'
import { Field, FieldGroup, FieldSet, FieldLegend, FieldSeparator } from '~/components/field'
import { Button } from '~/components/button'

const filterVisibleGroups = ({ hide = false }: FormGroup) => !hide

const filterVisibleFields = (group: FormGroup): FormGroup => {
  return {
    ...group,
    fields: (group.fields ?? [])
      .filter(({ hide = false }) => !hide)
      .map(({ hide: _, ...field }) => field),
  }
}

export function FormField<F = ReturnType<typeof useForm>>({
  form: _form,
  groups,
  submit,
  cancel,
  invalidFieldset: _,
  ...props
}: FormFieldProps<F> & Omit<React.ComponentProps<'form'>, 'onSubmit'>) {
  const form = _form as unknown as ReturnType<typeof useForm>
  const { isViewMode, isEditMode } = useFormMode({ onSubmit: props.onSubmit, form })

  const Tagname = isViewMode ? ('div' as 'form') : 'form'
  const visibleGroups = groups.filter(filterVisibleGroups).map(filterVisibleFields)
  const showCancelModal = (cancel?.requireConfirm ?? true) && cancel?.children === 'Batal'

  return (
    <Tagname {...props}>
      <FieldGroup>
        {visibleGroups.map(({ fields = [], column, ...group }, groupIndex) => (
          <FieldGroup key={groupIndex} className={group.table ? 'overflow-x-auto' : void 0}>
            <FieldSet>
              {group.title ? (
                <>
                  <FieldLegend className='sticky left-0 w-fit'>{group.title}</FieldLegend>
                  <FieldSeparator />
                </>
              ) : (
                <FieldLegend className='sr-only'>{`unassigned-name-${groupIndex + 1}`}</FieldLegend>
              )}

              {group.table ? (
                <FormTable
                  form={form}
                  tableName={group.table.name}
                  fields={group.table.fields}
                  addButtonProps={group.table.addButtonProps}
                  removeActionProps={group.table.removeActionProps}
                  isViewMode={isViewMode}
                  isEditMode={isEditMode}
                />
              ) : (
                <FormFieldGroup
                  form={form}
                  fields={fields}
                  isViewMode={isViewMode}
                  column={column}
                />
              )}
            </FieldSet>
          </FieldGroup>
        ))}

        {isEditMode && (
          <Field orientation='horizontal' className='flex justify-end'>
            <form.Subscribe selector={(formState) => [formState.isSubmitting]}>
              {([isSubmitting]) => (
                <Button
                  {...submit}
                  type='submit'
                  disabled={submit?.disabled ?? isSubmitting}
                  className={cn(
                    'relative bg-black text-white hover:bg-black/80',
                    submit?.className
                  )}
                >
                  {isSubmitting && (
                    <Spinner className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' />
                  )}
                  <span className={cn(isSubmitting ? 'opacity-0' : '') || void 0}>
                    {submit?.children ?? FORM_CONSTANTS.SUBMIT_BUTTON_TEXT}
                  </span>
                </Button>
              )}
            </form.Subscribe>

            {showCancelModal ? (
              <ModalCancelForm {...cancel} />
            ) : (
              <Button
                variant='outline'
                {...omit({ ...cancel }, ['children', 'type', 'requireConfirm', 'onModalCancel'])}
                type='button'
              >
                {cancel?.children ?? FORM_CONSTANTS.CANCEL_BUTTON_TEXT}
              </Button>
            )}
          </Field>
        )}
      </FieldGroup>
    </Tagname>
  )
}

import type { FormFieldProps } from '~/types/form'
import type { AnyFormApi } from '@tanstack/react-form'
import { useMemo } from 'react'

export const useFormMode = <F>(props: Pick<FormFieldProps<F>, 'onSubmit' | 'form'>) => {
  return useMemo(() => {
    const form = props.form as AnyFormApi
    const isViewMode = !props.onSubmit || !form.options?.validators
    return {
      isViewMode,
      isEditMode: !isViewMode,
    }
  }, [props.onSubmit, props.form])
}

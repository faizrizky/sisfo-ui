import { createFormHook, createFormHookContexts } from '@tanstack/react-form'
import { default as InputController } from '@/form/InputController'
import { default as FormLabel } from '@/form/FormLabel'
import { default as FormButton } from '@/form/FormButton'

const { fieldContext, useFieldContext, formContext, useFormContext } = createFormHookContexts()

const { useAppForm } = createFormHook({
  fieldComponents: {
    Label: FormLabel,
    InputController,
  },
  formComponents: {
    Button: FormButton,
  },
  fieldContext,
  formContext,
})

export { useAppForm, fieldContext, useFieldContext, formContext, useFormContext }

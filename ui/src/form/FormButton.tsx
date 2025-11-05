import type { VariantProps } from 'class-variance-authority'
import type { buttonVariants } from '$/ui/button'
import { default as React } from 'react'
import { LoaderCircle } from 'lucide-react'
import { useStore } from '@tanstack/react-form'
import { Button } from '$/ui/button'
import { cn } from '$/lib/utils'
import { useFormContext } from '$/hooks/useAppForm'

type SubmitButtonProps = React.ComponentProps<'button'> & VariantProps<typeof buttonVariants>

function FormButton({ children, disabled = false, className, ...restProps }: SubmitButtonProps) {
  const form = useFormContext()

  const [isSubmitting, canSubmit] = useStore(form.store, (state) => [
    state.isSubmitting,
    state.canSubmit,
  ])
  const isDisabled = disabled || isSubmitting || !canSubmit

  return (
    <Button
      {...restProps}
      asChild={false}
      type='submit'
      disabled={isDisabled}
      className={cn('min-w-24', className)}
    >
      {isSubmitting && <LoaderCircle className='animate-spin' />}
      {children}
    </Button>
  )
}

export default FormButton

import { FieldDescription, FieldError } from '~/components/field'

export interface FieldFeedbackProps {
  isInvalid: boolean
  errors?: ({ message?: string | undefined } | undefined)[]
  children?: React.ReactNode
}

export const FieldFeedback: React.FC<FieldFeedbackProps> = ({ isInvalid, errors, children }) => {
  if (isInvalid && errors) {
    return <FieldError errors={errors} />
  }

  if (children) {
    return <FieldDescription>{children}</FieldDescription>
  }

  return null
}

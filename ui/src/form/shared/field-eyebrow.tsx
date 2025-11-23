import { cn } from '../../lib/utils'
import { FieldLabel, FieldTitle } from '../../field'

interface FieldLabelTitleProps {
  htmlFor?: string
  children?: React.ReactNode
}

export const FieldEyebrow: React.FC<FieldLabelTitleProps> = ({ htmlFor, children }) => {
  const className = cn('in-data-[slot="table"]:sr-only')

  if (htmlFor) {
    return (
      <FieldLabel htmlFor={htmlFor} className={className}>
        {children}
      </FieldLabel>
    )
  }

  return <FieldTitle className={className}>{children}</FieldTitle>
}

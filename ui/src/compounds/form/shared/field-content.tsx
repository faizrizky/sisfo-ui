import { cn } from '~/lib/utils'
import { FORM_CONSTANTS } from '~/constants'

export interface FieldContentProps {
  isViewMode: boolean
  value?: React.ReactNode
  name?: string
  className?: string
  children: React.ReactNode
}

export const FieldContent: React.FC<FieldContentProps> = ({
  isViewMode,
  value,
  name,
  className,
  children,
}) => {
  if (isViewMode) {
    return (
      <div id={name} className={cn('wrap-anywhere whitespace-pre-line', className)}>
        {(value ?? '') || FORM_CONSTANTS.EMPTY_VALUE_DISPLAY}
      </div>
    )
  }

  return <>{children}</>
}

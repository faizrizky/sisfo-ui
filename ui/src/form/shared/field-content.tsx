import { FORM_CONSTANTS } from '../constants'

export interface FieldContentProps {
  isViewMode: boolean
  value?: string | string[]
  name?: string
  children: React.ReactNode
}

export const FieldContent: React.FC<FieldContentProps> = ({
  isViewMode,
  value,
  name,
  children,
}) => {
  if (isViewMode) {
    const displayValue = Array.isArray(value) ? value.join(', ') : value
    return (
      <p id={name} className='wrap-anywhere'>
        {(displayValue ?? '') || FORM_CONSTANTS.EMPTY_VALUE_DISPLAY}
      </p>
    )
  }

  return <>{children}</>
}

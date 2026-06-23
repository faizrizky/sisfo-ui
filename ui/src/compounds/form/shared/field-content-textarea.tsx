import { cn } from '~/lib/utils'
import { default as useClampDetection } from '~/hooks/use-clamp-detection'
import { FORM_CONSTANTS } from '~/constants'

export interface FieldContentTextareaProps {
  isViewMode: boolean
  value?: React.ReactNode
  name?: string
  className?: string
  children: React.ReactNode
  maxLines?: number
}

export const FieldContentTextarea: React.FC<FieldContentTextareaProps> = ({
  isViewMode,
  value,
  name,
  className,
  maxLines,
  children,
}) => {
  const { ref: textRef, isExpanded, setIsExpanded, isClamped } = useClampDetection()

  if (isViewMode) {
    const textValue = typeof value === 'string' ? value : ''

    if (!textValue) {
      return (
        <div id={name} className={cn('wrap-anywhere whitespace-pre-line', className)}>
          {FORM_CONSTANTS.EMPTY_VALUE_DISPLAY}
        </div>
      )
    }

    return (
      <div id={name} className='group flex w-full flex-col items-start'>
        <div
          ref={textRef}
          className={cn('w-full text-left wrap-anywhere whitespace-pre-line', className)}
          style={
            !isExpanded
              ? {
                  display: '-webkit-box',
                  WebkitLineClamp: maxLines,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }
              : undefined
          }
        >
          {textValue}
        </div>
        {(isClamped || isExpanded) && (
          <button
            type='button'
            onClick={() => setIsExpanded(!isExpanded)}
            className='text-primary hover:text-primary/80 mt-2 flex cursor-pointer items-center text-sm font-bold focus:outline-none'
          >
            {isExpanded ? (
              <div>
                <span>Sembunyikan</span>
                <span>▴</span>
              </div>
            ) : (
              <div>
                <span>Selengkapnya</span>
                <span>▾</span>
              </div>
            )}
          </button>
        )}
      </div>
    )
  }

  return <>{children}</>
}

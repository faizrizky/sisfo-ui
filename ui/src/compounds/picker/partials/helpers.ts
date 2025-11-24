import type { DateRange, Mode } from 'react-day-picker'
import { isDateRange } from 'react-day-picker'

export function formatDateValue(
  mode: Mode,
  selected: Date | Date[] | DateRange | undefined
): string {
  if (!selected) return ''

  if (mode === 'single' && selected instanceof Date) {
    return selected.toLocaleDateString()
  }

  if (mode === 'range' && isDateRange(selected)) {
    const fromDate = selected.from?.toLocaleDateString() ?? ''
    const toDate = selected.to ? ` s.d ${selected.to.toLocaleDateString()}` : ''
    return `${fromDate}${toDate}`
  }

  if (mode === 'multiple' && Array.isArray(selected) && selected.length > 0) {
    return selected.map((date) => date.toLocaleDateString()).join(', ')
  }

  return ''
}

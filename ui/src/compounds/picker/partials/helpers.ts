import type { DateRange, Mode } from 'react-day-picker'
import { isDateRange } from 'react-day-picker'
import { default as dayjs } from 'dayjs'

export function formatDateValue(
  mode: Mode,
  selected: Date | Date[] | DateRange | undefined
): string {
  if (!selected) return ''

  if (mode === 'single' && selected instanceof Date) {
    return dayjs(selected).format('DD/MM/YYYY')
  }

  if (mode === 'range' && isDateRange(selected)) {
    const fromDate = dayjs(selected.from).format('DD/MM/YYYY') ?? ''
    const toDate = selected.to ? ` s.d ${dayjs(selected.to).format('DD/MM/YYYY')}` : ''
    return `${fromDate}${toDate}`
  }

  if (mode === 'multiple' && Array.isArray(selected) && selected.length > 0) {
    return selected.map((date) => dayjs(date).format('DD/MM/YYYY')).join(', ')
  }

  return ''
}

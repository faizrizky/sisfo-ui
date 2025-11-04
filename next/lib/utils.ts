import type { ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { clsx } from 'clsx'

export * as yup from 'yup'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

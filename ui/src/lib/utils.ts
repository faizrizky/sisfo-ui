import type { ResponseBase } from '~/types/global'
import type { FileTypeResult } from 'file-type'
import type { ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { clsx } from 'clsx'
import { isAxiosError } from 'axios'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

function joinPaths(...paths: string[]): string {
  return paths
    .filter(Boolean)
    .map((p, i) => (i === 0 ? p.replace(/\/$/, '') : p.replace(/^\/|\/$/g, '')))
    .join('/')
}

function qstring<T extends object = object>(
  baseUrl: string,
  obj: T,
  options: {
    encodeValues?: boolean
    encodeKeys?: boolean
    skipNulls?: boolean
    skipEmpty?: boolean
    arrayFormat?: 'brackets' | 'comma' | 'repeat' | 'indices'
  } = {}
): string {
  // Default options
  const {
    encodeValues = true,
    encodeKeys = true,
    skipNulls = false,
    skipEmpty = false,
    arrayFormat = 'brackets',
  } = options

  // Early return for empty objects
  if (
    !obj ||
    typeof obj !== 'object' ||
    Object.keys(obj).length === 0 ||
    (Array.isArray(obj) && obj.length === 0)
  ) {
    return baseUrl
  }

  // Function to encode value based on options
  const encode = (value: string): string => {
    return encodeValues ? encodeURIComponent(value) : value
  }

  // Function to encode key based on options
  const encodeKey = (key: string): string => {
    return encodeKeys ? encodeURIComponent(key) : key
  }

  // Helper function to handle arrays based on arrayFormat option
  const formatArray = (key: string, arr: any[]): string[] => {
    if (arr.length === 0) {
      return [`${encodeKey(key)}=`]
    }

    return arr.map((value) => {
      const encodedValue = value === null || value === undefined ? '' : encode(String(value))

      switch (arrayFormat) {
        case 'brackets':
          return `${encodeKey(key)}[]=${encodedValue}`
        case 'comma':
          return arr.length > 1
            ? `${encodeKey(key)}=${arr.map((v) => (v === null || v === undefined ? '' : encode(String(v)))).join(',')}`
            : `${encodeKey(key)}=${encodedValue}`
        case 'indices':
          return `${encodeKey(key)}[${arr.indexOf(value)}]=${encodedValue}`
        case 'repeat':
        default:
          return `${encodeKey(key)}=${encodedValue}`
      }
    })
  }

  // Process the object into key-value pairs
  const pairs: string[] = []
  const url = baseUrl.endsWith('/') ? baseUrl.slice(0, baseUrl.length - 1) : baseUrl

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key]

      // Skip empty string
      if (typeof value === 'string' && !value && skipEmpty) {
        continue
      }

      // Skip null or undefined values if skipNulls is true
      if ((value === null || value === undefined) && skipNulls) {
        continue
      }

      // Handle different value types
      if (Array.isArray(value)) {
        // Handle arrays based on arrayFormat option
        if (arrayFormat === 'comma' && value.length > 0) {
          pairs.push(formatArray(key, value)[0])
        } else {
          pairs.push(...formatArray(key, value))
        }
      } else if (typeof value === 'object' && value !== null) {
        // Handle nested objects by flattening
        for (const nestedKey in value) {
          if (Object.prototype.hasOwnProperty.call(value, nestedKey)) {
            const nestedValue = value[nestedKey]
            if ((nestedValue === null || nestedValue === undefined) && skipNulls) {
              continue
            }

            const encodedNestedValue =
              nestedValue === null || nestedValue === undefined ? '' : encode(String(nestedValue))
            pairs.push(`${encodeKey(key)}[${encodeKey(nestedKey)}]=${encodedNestedValue}`)
          }
        }
      } else {
        // Handle primitive values
        const encodedValue = value === null || value === undefined ? '' : encode(String(value))
        pairs.push(`${encodeKey(key)}=${encodedValue}`)
      }
    }
  }

  // Join all pairs and prepend with '?'
  return url + (pairs.length > 0 ? `?${pairs.join('&')}` : '')
}

function without<T extends object, K extends keyof T>(obj: T, keys: K[]) {
  const clone = { ...obj }
  for (const key of keys) {
    delete clone[key]
  }
  return clone
}

function omit<T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> {
  return without(obj, keys)
}

function createResponseSuccess<T>(data: T): ResponseBase<T> {
  return { data }
}

function createResponseError<T>(e: unknown, data?: T, fallback = ''): ResponseBase<T> {
  // This will help us debug in development mode.
  // → It's a good habit to log the error only during development
  //   so that production users don’t see raw errors.
  const error = { message: fallback || 'Something went wrong, try again later.' }
  const fallbackData = data as T

  if (isAxiosError<{ message: string }, T>(e)) {
    if (e.response?.data && 'message' in e.response.data) {
      error.message = e.response.data.message
    }
  }

  return { data: fallbackData, error }
}

/**
 * Reverse enum key-value to value-key
 *
 * @param enums Enumerable / iterator constant
 * @returns Map<string, T>
 */
function reversedEnum<T>(enums: T) {
  const map = new Map()

  for (const k in enums) {
    const v = enums[k]

    if (map.has(v)) {
      continue
    }

    map.set(v, k)
  }

  return map as Map<string, keyof T>
}

function downloadExport(blobOrUrl: Blob | string, fileName = 'Filename.pdf') {
  const link = document.createElement('a')

  // No blob, just url
  if (!(blobOrUrl instanceof Blob)) {
    link.href = blobOrUrl

    // Insert to DOM and auto click
    document.body.appendChild(link)
    link.click()

    // Clean up
    document.body.removeChild(link)
    return
  }

  // Convert blob to url
  const href = URL.createObjectURL(blobOrUrl)

  link.href = href
  link.download = fileName

  // Insert to DOM and auto click
  document.body.appendChild(link)
  link.click()

  // Clean up
  document.body.removeChild(link)
  URL.revokeObjectURL(href)
}

function isMimeAccepted(file: FileTypeResult, accept = '') {
  const acceptArray = accept.split(',').map((acc) => acc.trim())

  // Any files can included
  if (!accept || !acceptArray.length) {
    return true
  }

  return acceptArray.some((accepted) => {
    const acc = accepted.toLowerCase()

    if (acc.endsWith('/*')) {
      // "image/*" → check only the type part "image"
      const [baseType] = acc.split('/')
      return file.mime.startsWith(`${baseType}/`)
    }

    // exact MIME match e.g. "application/pdf"
    if (acc.includes('/')) {
      return file.mime.toLowerCase() === acc
    }

    // extension fallback e.g. ".pdf"
    return file.ext.toLowerCase().endsWith(acc)
  })
}

async function getMediaType(url: string) {
  try {
    const response = await fetch(url, { method: 'GET', headers: { Range: 'bytes=0-0' } })
    const contentType = response.headers.get('Content-Type')

    if (!contentType) return 'error'

    return contentType
  } catch (error) {
    console.error('Error fetching URL:', error)
    return 'error'
  }
}

export {
  cn,
  omit,
  downloadExport,
  without,
  qstring,
  joinPaths,
  getMediaType,
  reversedEnum,
  createResponseSuccess,
  createResponseError,
  isMimeAccepted,
}

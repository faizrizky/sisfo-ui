// Helpers for request/response stuff

import type { ResponseBase } from './type'

function createResponseSuccess<T>(data: T): ResponseBase<T> {
  return { data }
}

function createResponseError<T>(error: unknown, data?: T): ResponseBase<T> {
  // This will help us debug in development mode.
  // → It's a good habit to log the error only during development
  //   so that production users don’t see raw errors.
  if (process.env.APP_URL_ENV === 'development') {
    console.log(error)
  }
  return { data: data as T, error: Boolean(error) }
}

export { createResponseSuccess, createResponseError }

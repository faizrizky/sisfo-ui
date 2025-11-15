export interface ResponseBase<T> {
  data: T
  error?: unknown
}

export interface ResponseNext<P = object, S = object> {
  params: Promise<P>
  searchParams: Promise<S>
}

export interface Pagination<T = null> {
  page?: number
  perPage?: number
  total?: number
  totalPages?: number
  q?: string
  data: T
}

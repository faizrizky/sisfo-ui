interface ResponseBase<T> {
  data: T
  error?: { message: string }
}

interface ResponseNext<P = object, S = object> {
  params: Promise<P>
  searchParams: Promise<S>
}

interface Pagination<T = null> {
  page?: number
  perPage?: number
  total?: number
  totalPages?: number
  q?: string
  data: T
}

export type { Pagination, ResponseBase, ResponseNext }

interface NextPageRequest<P = object, S = object> {
  params: Promise<P>
  searchParams: Promise<S>
}

interface PaginationResponse<T = null> {
  page?: string | number
  perPage?: string | number
  total?: string | number
  totalPages?: string | number
  q?: string
  data?: T
}

type Pagination<T = unknown> = Omit<PaginationResponse<T>, 'data'>

export type { NextPageRequest, PaginationResponse, Pagination }

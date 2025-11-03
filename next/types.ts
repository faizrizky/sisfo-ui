interface TableResponse<T = object> {
  page?: string | number
  perPage?: string | number
  total?: string | number
  totalPages?: string | number
  q?: string
  data?: T
}

type Pagination<T = object> = Omit<TableResponse<T>, 'data'>

export type { TableResponse, Pagination }

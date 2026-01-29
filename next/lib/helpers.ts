// Global helpers

import type { Pagination } from '@sisfo-remake/ui/types'

/**
 * @internal
 */
interface CreatePaginationPayload<T = null> {
  data: T
  total?: number
  skip?: number
  limit?: number
}

export function createPagination<T = null>(opt: CreatePaginationPayload<T>): Pagination<T> {
  const { data, total = -1, skip = 0, ...rest } = opt
  const limit = !rest.limit || skip + rest.limit === total ? 10 : rest.limit

  // Fallback ketika total belum diketahui
  if (total < 0 || Number.isNaN(total)) {
    return {
      page: 1,
      perPage: 1,
      total: -1,
      totalPages: 1,
      data,
    }
  }

  const page = Math.floor(skip / limit) + 1
  const totalPages = Math.ceil(total / limit)

  return {
    page,
    perPage: limit,
    total,
    totalPages,
    data,
  }
}

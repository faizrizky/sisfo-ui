// Helpers for request/response stuff

import type { PaginationResponse } from '@/types'

export interface CreatePaginationResponsePayload<T = null> {
  data: T
  total?: number
  skip?: number
  limit?: number
}

export function createPaginationResponse<T = null>(
  opt: CreatePaginationResponsePayload<T>
): PaginationResponse<T> {
  const { data, total = -1, skip = 0, limit = 30 } = opt
  const safeLimit = limit > 0 ? limit : 30

  // Fallback ketika total belum diketahui
  if (total < 0 || Number.isNaN(total)) {
    return {
      page: 1,
      perPage: safeLimit,
      total: -1,
      totalPages: 1,
      data,
    }
  }

  return {
    page: Math.floor(skip / safeLimit) + 1,
    perPage: safeLimit,
    total,
    totalPages: Math.ceil(total / safeLimit),
    data,
  }
}

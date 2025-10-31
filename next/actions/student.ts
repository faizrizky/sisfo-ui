'use server'

import type { Pagination } from '@/types'
import { default as DUMMY } from '@/dummy.json'

export const getStudents = async ({ pagination }: { pagination: Pagination }) => {
  await new Promise((res) => setTimeout(res, 100))

  const currentPage = pagination?.page && !isNaN(+pagination.page) ? +pagination.page : 1
  const currentLimit = pagination?.limit && !isNaN(+pagination.limit) ? +pagination.limit : 10

  // Gandakan data dummy biar totalnya lebih banyak
  const originalData = Array.from({ length: 10 }, () => DUMMY.students).flat()

  // Hitung index awal & akhir untuk slice
  const startIndex = (currentPage - 1) * currentLimit
  const endIndex = startIndex + currentLimit

  const data = originalData.slice(startIndex, endIndex).map((item, index) => ({
    ...item,
    id: `${startIndex + index + 1}`,
  }))

  return {
    items: data,
    pagination: {
      page: currentPage,
      limit: currentLimit,
      totalPage: Math.ceil(originalData.length / currentLimit),
      totalData: data.length ? originalData.length : -1,
    },
  }
}

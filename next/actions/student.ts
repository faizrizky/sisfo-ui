'use server'

import type { Pagination } from '@/types'
import { mockPaginationData } from '@/lib/helpers'
import { default as DUMMY } from '@/dummy.json'

export const getStudents = async (searchParams: Pagination) => {
  return await mockPaginationData(DUMMY.students, searchParams, [
    { key: 'type', values: [...new Set(DUMMY.students.map((item) => item.type))] },
    { key: 'category', values: [...new Set(DUMMY.students.map((item) => item.category))] },
  ])
}

'use client'

import type { Pagination } from '@/types'
import type { default as DUMMY } from '@/dummy.json'
import { TableView } from '@sisfo-remake/ui/table-view'
import { studentProfileColumn } from '@/columns/student-profile'

export default function TableClient({
  students,
  pagination,
}: {
  students: (typeof DUMMY)['students']
  pagination: Pagination
}) {
  return (
    <TableView columns={studentProfileColumn} data={students} pagination={pagination}>
      {/*  */}
    </TableView>
  )
}

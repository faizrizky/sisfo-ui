'use client'

import type { TableResponse } from '@/types'
import type { StudentProfile } from '@/feat/student/type'
import { TableView } from '@sisfo-remake/ui/table-view'
import { studentProfileColumn } from '@/columns/student-profile'

export function TableClient({ data, ...pagination }: TableResponse<StudentProfile[]>) {
  return (
    <TableView
      {...{ data, pagination }}
      columns={studentProfileColumn}
      searchProps={{ placeholder: 'Cari Nama' }}
    />
  )
}

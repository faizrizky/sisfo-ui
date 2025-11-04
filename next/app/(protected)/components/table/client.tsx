'use client'

import type { TableResponse } from '@/types'
import type { StudentProfile } from '@/feat/student/type'
import { TableView } from '@sisfo-remake/ui/table-view'
import { studentProfileColumn } from '@/columns/student-profile'

export function TableClient({ data, ...pagination }: TableResponse<StudentProfile[]>) {
  return (
    <TableView
      columns={studentProfileColumn}
      data={data}
      search={{ placeholder: 'Cari Nama' }}
      pagination={{ searchParams: pagination }}
      filter={{
        groups: [
          {
            key: 'target.framework',
            title: 'Framework',
            placeholder: { select: 'Select framework...' },
            items: [
              { value: 'Next JS', label: 'Next JS' },
              { value: 'Angular', label: 'Angular' },
              { value: 'Svelte Kit', label: 'Svelte Kit' },
            ],
          },
          {
            key: 'key.prefer',
            title: 'Prefer',
            items: [
              { value: 'DX Friendly', label: 'DX Friendly' },
              { value: 'Flexible', label: 'Flexible' },
            ],
          },
        ],
      }}
    />
  )
}

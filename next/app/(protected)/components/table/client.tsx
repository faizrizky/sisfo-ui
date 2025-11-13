'use client'

import type { TableResponse } from '@/types'
import type { StudentProfile } from '@/feat/student/type'
import { Plus } from 'lucide-react'
import { TableView } from '@sisfo-remake/ui/table-view'
import { Button } from '@sisfo-remake/ui/button'
import { default as DUMMY } from '@/dummy.json'
import { studentProfileColumn } from '@/columns/student-profile'

export function TableClient({ data, ...pagination }: TableResponse<StudentProfile[]>) {
  const types = [...new Set(DUMMY.students.map((student) => student.type))]
  const categories = [...new Set(DUMMY.students.map((student) => student.category))]

  return (
    <TableView
      columns={studentProfileColumn}
      data={data}
      search={{ placeholder: 'Cari Nama' }}
      pagination={{ searchParams: pagination }}
      insertBefore={
        <Button>
          <Plus />
          Tambah
        </Button>
      }
      filter={{
        groups: [
          {
            key: 'type',
            title: 'Tipe',
            placeholder: { select: 'Pilih tipe...', search: 'Cari tipe...' },
            items: types.map((type) => ({ value: type, label: type })),
          },
          {
            key: 'category',
            title: 'Kategori',
            placeholder: { select: 'Pilih kategori...', search: 'Cari kategori...' },
            items: categories.map((type) => ({ value: type, label: type })),
          },
        ],
      }}
    />
  )
}

'use client'

import type { Pagination } from '@sisfo-remake/ui/types'
import type { Student } from '@/feat/student/dto'
import { TableView } from '@sisfo-remake/ui/src'
import { toast } from '@sisfo-remake/ui'
import { studentProfileColumn } from '@/columns/student'

// ✅ [Rule: Always name as client.tsx for clarity]
//
// Always name the file as "client.tsx" if your server page requires
// one single React Client Component as a wrapper.
//
// This helps differentiate between:
// - `page.tsx` → Server Component (async, handles data fetching)
// - `client.tsx` → Client Component (interactive, handles UI logic)
//
// By following this naming pattern, developers can immediately tell
// where the client-side logic is handled without reading the entire file.
//
// ⚠️ Even if your route folder name is in another language
//     (e.g. `/mahasiswa/daftar/client.tsx`),
//     always name the component and file in English.
//
// Example:
// Route: /mahasiswa/daftar → File: client.tsx → Component: StudentsListClient
//
// Reason:
// 1. English naming is the global standard in professional codebases.
// 2. It ensures consistency across the project, no matter the language of routes.
// 3. It makes collaboration easier for international or future developers.
// 4. English names also align better with React and Next.js conventions.
//
// Following this practice keeps your client components clear, predictable,
// and easy to locate in large applications.
export function TableClient({ data, ...pagination }: Pagination<Student[]>) {
  const handleExportStudent = async () => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        resolve()
        toast.success('Berhasil ekspor')
      }, 3000)
    })
  }

  return (
    <TableView
      columns={studentProfileColumn}
      data={data}
      search={{ placeholder: 'Cari Nama' }}
      pagination={{ searchParams: pagination }}
      filter={{
        groups: [
          {
            type: 'calendar',
            key: 'date',
            placeholder: {
              select: 'Select Date',
            },
            title: 'Date',
            calendar: {
              format: 'DD-MM-YYYY',
              disabled: {
                before: new Date(),
              },
            },
          },
          {
            key: 'role',
            placeholder: {
              select: 'Select Role',
            },
            title: 'Role',
            combobox: { commandInput: { placeholder: 'Search Role' } },
            items: [
              { value: '1', label: 'Admin' },
              { value: '2', label: 'Moderator' },
            ],
          },
          {
            type: 'select',
            key: 'status',
            select: {
              placeholder: 'Pilih status',
            },
            title: 'Status',
            items: [
              { value: '1', label: 'Aktif' },
              { value: '2', label: 'Tidak Aktif' },
            ],
          },
        ],
      }}
      exports={{
        onClick: handleExportStudent,
      }}
    />
  )
}

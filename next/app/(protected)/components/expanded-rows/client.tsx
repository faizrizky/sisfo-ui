'use client'

import type { ExpandedState, Row } from '@tanstack/react-table'
import type { Pagination } from '@sisfo-remake/ui/lib/type'
import type { Student } from '@/feat/student/dto'
import { useState } from 'react'
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react'
import { getExpandedRowModel } from '@tanstack/react-table'
import { TableView } from '@sisfo-remake/ui/table-view'
import { Button } from '@sisfo-remake/ui/button'
import { studentProfileColumn } from '@/columns/student'

const SubComponent: React.FC<{ row: Row<Student>; data: Student[] }> = ({ row, data }) => {
  return (
    <div className='flex flex-col gap-3'>
      <span className='font-medium'>Employees at {row.original.company}:</span>
      <TableView columns={studentProfileColumn} data={data} />
    </div>
  )
}

export function TableClient({ data, ...pagination }: Pagination<Student[]>) {
  const [expanded, setExpanded] = useState<ExpandedState>({})

  return (
    <TableView
      columns={[
        {
          accessorKey: 'company',
          header: () => 'Company',
          meta: {
            className: 'w-full!',
          },
        },
        {
          id: 'expand',
          header: () => '',
          cell: ({ row }) => (
            <div className='flex justify-end'>
              <Button
                onClick={row.getToggleExpandedHandler()}
                variant='ghost'
                className='flex cursor-pointer'
              >
                {row.getIsExpanded() ? <ChevronUpIcon /> : <ChevronDownIcon />}
              </Button>
            </div>
          ),
        },
      ]}
      data={data}
      search={{ placeholder: 'Cari Nama' }}
      pagination={{ searchParams: pagination }}
      options={{
        state: {
          expanded,
        },
        onExpandedChange: setExpanded,
        getRowCanExpand: () => true,
        getExpandedRowModel: getExpandedRowModel(),
      }}
      renderSubComponent={({ row }) => <SubComponent {...{ row, data }} />}
    />
  )
}

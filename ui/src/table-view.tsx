'use client'

import type { ColumnDef, TableOptions } from '@tanstack/react-table'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/table'
import { Input } from '@/input'
import { Button } from '@/button'

interface TableViewProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data?: TData[]
  config?: Omit<TableOptions<TData>, 'data' | 'columns' | 'getCoreRowModel'>
}

function TableView<TData, TValue>({ columns, data = [], config }: TableViewProps<TData, TValue>) {
  const table = useReactTable({
    ...config,
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div data-slot='table-container' className='bg-background p-6'>
      <div className='before:bg-secondary before:border-border relative before:absolute before:top-0 before:right-0 before:left-0 before:h-15 before:rounded-tl-md before:rounded-tr-md before:border-b'>
        <div className='relative overflow-x-auto rounded-md'>
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      {...{
                        style: {
                          width: header.column.getSize(),
                          minWidth: 0.75 * header.column.getSize(),
                        },
                      }}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        <div className='line-clamp-1'>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </div>
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className='h-24 text-center'>
                    Belum ada data.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        <div className='mt-6 flex flex-col flex-wrap justify-between gap-3 lg:flex-row lg:items-center'>
          <div className='grow text-sm opacity-60'>Menampilkan 1 hingga 10 dari 10 data</div>
          <div className='-mx-4 flex justify-between gap-4 lg:mx-0'>
            <Button variant='ghost' size='icon'>
              <ChevronLeft />
            </Button>
            <div className='flex flex-nowrap items-center gap-3'>
              <Input defaultValue='1' size={2} className='h-8 text-center' />
              <div className='whitespace-nowrap opacity-60'>dari 2</div>
            </div>
            <Button variant='ghost' size='icon'>
              <ChevronRight />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export { TableView }

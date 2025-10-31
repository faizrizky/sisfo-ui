'use client'

import type { ColumnDef, TableOptions } from '@tanstack/react-table'
import { useLayoutEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/table'
import { cn } from '@/lib/utils'
import { Input } from '@/input'
import { Button } from '@/button'

const PAGINATION_CONFIG = {
  page: 1,
  limit: 10,
  totalPage: 1,
  totalData: -1,
}

interface TableViewProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data?: TData[]
  config?: Omit<TableOptions<TData>, 'data' | 'columns' | 'getCoreRowModel'>
  pagination?: {
    page?: string | number
    limit?: string | number
    totalPage?: string | number
    totalData?: string | number
  }
}

function TableView<TData, TValue>({
  columns,
  data = [],
  config,
  pagination = PAGINATION_CONFIG,
}: TableViewProps<TData, TValue>) {
  const divRef = useRef<HTMLDivElement | null>(null)
  const table = useReactTable({
    ...config,
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  const isEmpty = !table.getRowModel().rows?.length

  const { page = 1, limit = 10, totalPage = 1, totalData = -1 } = pagination
  const start = (+page - 1) * +limit + 1
  const end = Math.min(+page * +limit, +totalData)

  useLayoutEffect(() => {
    const span = document.getElementById('table-no-data')

    if (!divRef.current || !span || !isEmpty) {
      return
    }

    const observer = new ResizeObserver((entries) => {
      entries.forEach((entry) => {
        span.style.width = entry.contentRect.width + 'px'
        span.classList.remove(cn('invisible'))
      })
    })

    // Observe parent width
    observer.observe(divRef.current)

    return () => {
      observer.disconnect()
    }
  }, [isEmpty])

  return (
    <div data-slot='table-container' className='bg-background p-6'>
      <div className='before:bg-secondary before:border-border relative before:absolute before:top-0 before:right-0 before:left-0 before:h-15 before:rounded-tl-md before:rounded-tr-md before:border-b'>
        <div ref={divRef} className='relative overflow-x-auto rounded-md'>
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
              {!isEmpty ? (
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
                  <TableCell colSpan={columns.length} className='h-60 text-center'>
                    <span id='table-no-data' className='invisible sticky left-0 -mx-5 block'>
                      Belum ada data.
                    </span>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        <div className='mt-6 flex flex-col flex-wrap justify-between gap-3 lg:flex-row lg:items-center'>
          {!isEmpty && (
            <div className='grow text-sm opacity-60'>
              Menampilkan {start} hingga {end} dari {+totalData} data
            </div>
          )}
          {+totalData > 0 && (
            <div className='-mx-4 flex justify-between gap-4 first:grow'>
              <Button variant='ghost' size='icon'>
                <ChevronLeft />
              </Button>
              <div className='flex flex-nowrap items-center gap-3'>
                <Input
                  name='table-current-page'
                  defaultValue={page}
                  size={2}
                  className='h-8 text-center'
                />
                <div className='whitespace-nowrap opacity-60'>dari {+totalPage}</div>
              </div>
              <Button variant='ghost' size='icon'>
                <ChevronRight />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export { TableView }

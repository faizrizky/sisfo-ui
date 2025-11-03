'use client'

import type { ColumnDef, TableOptions } from '@tanstack/react-table'
import { useEffect, useRef, useState } from 'react'
import { usePathname, useSearchParams, useRouter } from 'next/navigation'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/tooltip'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/table'
import { cn, omit, qstring } from '@/lib/utils'
import { Input } from '@/input'
import { Button } from '@/button'

// --- Type Definitions ---
interface TableViewOptions {
  /**
   * Elements before search bar
   */
  beforeSearchBar?: React.ReactNode
  /**
   * Elements before search bar wrapper
   */
  insertBefore?: React.ReactNode
  /**
   * Passed to router.push to control scroll behavior after navigation
   * @default false
   */
  scroll?: boolean
  /**
   * Prevents blurring the input field after form submission
   * @default false
   */
  keepInputFocus?: boolean
  /**
   * Showing data text in table pagination
   * @default 'Menampilkan %x hingga %y dari %z data'
   */
  paginationDataText?: string
  /**
   * Show tooltip if text content is overlapping the table cell
   * @default '[name]'
   */
  tooltipCellId?: string[]
  /**
   * Tooltip div element props, `line-clamp-1` if `tooltipCellId` matches the id
   * @default {className:'line-clamp-1'}
   */
  tooltipDivProps?: React.ComponentPropsWithRef<'div'>
  /**
   * Input element props
   * @default {}
   */
  searchProps?: Omit<React.ComponentPropsWithRef<'input'>, 'name' | 'onChange'>
  /**
   * Placeholder icon for table search. Only work if `searchProps` defined
   */
  searchIcon?: React.ReactNode
}

interface TableViewProps<TData, TValue> extends TableViewOptions {
  /**
   * Column definitions for react-table
   */
  columns: ColumnDef<TData, TValue>[]
  /**
   * Allows passing extra react-table options
   */
  config?: Omit<TableOptions<TData>, 'data' | 'columns' | 'getCoreRowModel'>
  /**
   * Object containing pagination metadata (page, total, etc.)
   * @default {page,perPage,total,totalPages}
   */
  pagination?: object
  /**
   * Main data for your table operation
   */
  data?: TData[] // The actual data array
  /**
   * Query string replacement for current page
   * @default 'page'
   */
  pageKey?: string
  /**
   * Query string replacement for max row length
   * @default 'perPage'
   */
  perPageKey?: string
  /**
   * Query string replacement for total item of data
   * @default 'total'
   */
  totalKey?: string
  /**
   * Query string replacement for total page
   * @default 'totalPages'
   */
  totalPagesKey?: string
  /**
   * Query string replacement for search
   * @default 'q'
   */
  qKey?: string
}

interface TableViewPaginationInputProps
  extends Pick<TableViewOptions, 'scroll' | 'keepInputFocus'>,
    Pick<TableViewProps<unknown, unknown>, 'pageKey'> {
  page: number
  totalPages: number
}

interface TableViewTooltipProps extends React.ComponentPropsWithRef<'div'> {
  /**
   * If true, enables logic to show a tooltip *only* when the
   * text overflows and is truncated.
   * @default false
   */
  tooltipOnOverflow?: boolean
}

// --- Component: TableViewTooltip

/**
 * A wrapper component that displays a tooltip ONLY when its
 * text content overflows and is truncated by 'line-clamp-1'.
 *
 * This prevents unnecessary tooltips for short text.
 * @param {TableViewTooltipProps}
 */
function TableViewTooltip({
  children,
  className,
  ref,
  tooltipOnOverflow = false,
  ...props
}: TableViewTooltipProps) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  /**
   * State to control whether the tooltip should be shown.
   * We default to false to prevent a "flash" of the tooltip
   * before the overflow check has run.
   */
  const [showTooltip, setShowTooltip] = useState(false)
  const [open, onOpenChange] = useState(false)

  /**
   * We need a ref to the DOM element to measure it.
   * If the parent forwards a ref, we use it.
   * If not, we create our own local ref.
   */
  const localRef = useRef<HTMLDivElement | null>(null)
  const targetRef = ref ?? localRef

  /**
   * This is the DOM element that will be rendered,
   * whether it's wrapped in a tooltip or not.
   */
  const content = (
    <div
      {...props}
      ref={targetRef}
      data-slot={!tooltipOnOverflow || !showTooltip ? 'table-cell-text' : 'table-cell-tooltip'}
      className={cn(tooltipOnOverflow && 'line-clamp-1', className) || void 0} // Apply line-clamp
    >
      {children}
    </div>
  )

  /**
   * We use useLayoutEffect because it runs *before* the browser
   * paints. This is crucial for DOM measurements to avoid any
   * flicker (i.e., showing the content, then showing the tooltip).
   */
  useEffect(() => {
    // Get the DOM element from the ref.
    // We cast `targetRef` as an object ref, as function refs aren't handled here.
    const element = (targetRef as React.RefObject<HTMLDivElement>)?.current
    if (!element) {
      return
    }

    /**
     * Re-usable function to check for overflow.
     * line-clamp-1 works by limiting horizontal space, so we
     * *must* check scrollWidth > clientWidth.
     * We also check scrollHeight for good measure.
     */
    const checkOverflow = () => {
      setShowTooltip(element.scrollHeight > element.clientHeight)
    }

    // 1. Check for overflow immediately on mount/layout.
    checkOverflow()

    // 2. Use ResizeObserver to check again if the element's
    //    size changes (e.g., window resize, sidebar toggle).
    const observer = new ResizeObserver(checkOverflow)
    observer.observe(element)

    // Cleanup: disconnect the observer when the component unmounts
    // or dependencies change.
    return () => {
      observer.disconnect()
    }
  }, [tooltipOnOverflow, targetRef, children]) // Re-run if prop changes or content changes

  useEffect(() => {
    // Cleanup after params or search params change
    return () => {
      onOpenChange(false)
    }
  }, [pathname, searchParams])

  return (
    <Tooltip
      open={open}
      onOpenChange={(val) => {
        // If the feature is disabled OR if it's enabled but
        // not overflowing, skip our Tooltip to show.
        if (!tooltipOnOverflow || !showTooltip) {
          return
        }

        // Otherwise, show the Tooltip.
        onOpenChange(val)
      }}
    >
      <TooltipTrigger asChild>{content}</TooltipTrigger>
      <TooltipContent>{children}</TooltipContent>
    </Tooltip>
  )
}

// --- Component: TableViewPaginationInput ---

/**
 * Handles the input field for manually jumping to a page number.
 * It manages its own local state which syncs to the URL parameter on form submission.
 * @param {TableViewPaginationInputProps} props
 */
function TableViewPaginationInput({
  page,
  totalPages,
  pageKey = '',
  scroll,
  keepInputFocus,
}: TableViewPaginationInputProps) {
  // Local state for the input value, kept separate from the URL 'page' state.
  const [selectedPage, setSelectedPage] = useState(page)
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()

  // Sync local state when the route (URL page parameter) changes externally.
  useEffect(() => setSelectedPage(page), [page])

  return (
    <form
      data-slot='table-pagination-form'
      onSubmit={(e) => {
        e.preventDefault()

        // 1. Validation: Do nothing if the page is the same, or if it's out of bounds.
        if (selectedPage === page || selectedPage < 1 || selectedPage > totalPages) {
          return
        }

        // 2. UX: Blur the input to hide the virtual keyboard on mobile, unless specified otherwise.
        if (!keepInputFocus && document.activeElement instanceof HTMLInputElement) {
          document.activeElement.blur()
        }

        // 3. Navigation: Update the URL query string to trigger a new data fetch.
        router.push(
          qstring(pathname, {
            // Merge existing search params with the new 'page' value
            ...Object.fromEntries(searchParams),
            [pageKey]: selectedPage,
          }),
          { scroll }
        )
      }}
    >
      <Input
        data-slot='table-pagination-input'
        name='table-current-page'
        type='number'
        min={1}
        max={totalPages}
        value={selectedPage.toString()}
        onChange={(e) => setSelectedPage(+e.target.value)} // The '+' converts the string value to a number
        size={2}
        className='h-8 text-center'
      />
    </form>
  )
}

// --- Component: TableViewSearchBar ---

function TableViewSearchBar({
  searchIcon,
  searchProps,
  scroll,
  keepInputFocus,
  pageKey = '',
  qKey = '',
}: Pick<
  TableViewProps<unknown, unknown>,
  'searchIcon' | 'searchProps' | 'scroll' | 'keepInputFocus' | 'pageKey' | 'qKey'
>) {
  const searchParams = useSearchParams()
  const query = searchParams.get(qKey ?? '') ?? ''
  const router = useRouter()
  const pathname = usePathname()
  const [search, setSearch] = useState(query)

  useEffect(() => setSearch(query), [query])

  return (
    <form
      data-slot='table-search-form'
      className='relative flex max-w-[254px] grow items-center justify-end'
      onSubmit={(e) => {
        e.preventDefault()

        const text = search.trim()
        const payload: Record<string, string> = {
          ...omit(Object.fromEntries(searchParams), [pageKey ?? '']),
          [qKey]: text,
        }

        if (payload.qKey === query) {
          return
        }

        if (!keepInputFocus && document.activeElement instanceof HTMLInputElement) {
          document.activeElement.blur()
        }

        router.push(qstring(pathname, !text && qKey ? omit(payload, [qKey]) : payload), {
          scroll,
        })
      }}
    >
      <Input
        {...searchProps}
        name='table-search'
        data-slot='table-search-input'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        autoComplete={searchProps?.autoComplete ?? 'off'}
      />
      {searchIcon}
    </form>
  )
}

// --- Main Component: TableView ---

/**
 * A reusable table component built on `@tanstack/react-table` that integrates with Next.js App Router for URL-based pagination.
 * It's designed to be flexible with different API response structures via customizable key props.
 * @param {TableViewProps<TData, TValue>} props
 * @template TData
 * @template TValue
 */
function TableView<TData, TValue>({
  columns,
  config,
  pagination,
  data = [],
  pageKey = 'page',
  perPageKey = 'perPage',
  totalKey = 'total',
  totalPagesKey = 'totalPages',
  qKey = 'q',
  scroll = false,
  keepInputFocus = false,
  paginationDataText = '',
  tooltipCellId = ['name'],
  tooltipDivProps = {},
  searchIcon,
  searchProps = {},
  beforeSearchBar,
  insertBefore,
}: TableViewProps<TData, TValue>) {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()

  // Hook to create the core table instance from @tanstack/react-table
  const table = useReactTable({
    ...config,
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  // --- Pagination Data Extraction and Validation ---
  // Use the provided keys to safely extract and convert potential string values from 'pagination' object to numbers.
  const page = +(pagination?.[pageKey as keyof typeof pagination] ?? 1)
  const perPage = +(pagination?.[perPageKey as keyof typeof pagination] ?? 10)
  const total = +(pagination?.[totalKey as keyof typeof pagination] ?? -1)
  const totalPages = +(pagination?.[totalPagesKey as keyof typeof pagination] ?? 1)

  // Guardrail for bad data: Throw an error if any value isn't a valid number.
  if (isNaN(page) || isNaN(perPage) || isNaN(total) || isNaN(totalPages)) {
    throw new Error(`Type error: pagination keys contain unexpected strings or invalid data.`)
  }

  // Derived state for pagination controls
  const isEmpty = !table.getRowModel().rows?.length
  const canPrev = page > 1
  const canNext = page < totalPages

  // --- Render ---
  return (
    <div data-slot='table-container' className='bg-background flex flex-col gap-5 p-6'>
      <div className='flex flex-wrap justify-between gap-2 *:gap-2'>
        <div>{insertBefore}</div>
        <div className='flex grow justify-end'>
          {beforeSearchBar}
          {!!Object.keys(searchProps).length && (
            <TableViewSearchBar
              {...{ pageKey, qKey, searchIcon, searchProps, scroll, keepInputFocus }}
            />
          )}
        </div>
      </div>
      <div className='before:bg-secondary before:border-border relative before:absolute before:top-0 before:right-0 before:left-0 before:h-15 before:rounded-tl-md before:rounded-tr-md before:border-b'>
        {/* This div handles horizontal scrolling (overflow-x-auto) on small screens. */}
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
                          // Sets the column width based on the react-table configuration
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
              {/* Renders the data rows */}
              {!isEmpty ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        <TableViewTooltip
                          {...tooltipDivProps}
                          tooltipOnOverflow={tooltipCellId
                            .map((s) => s.toLowerCase())
                            .includes(cell.column.id.toLowerCase())}
                        >
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableViewTooltip>
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                // Renders a large empty cell when there's no data.
                // The actual "Belum ada data." text is rendered separately below for positioning control.
                <TableRow>
                  <TableCell colSpan={columns.length} className='h-60' />
                </TableRow>
              )}
            </TableBody>
          </Table>

          {/* --- "No Data" Message Positioning Trick --- */}
          {/* This element is positioned outside the TableBody but inside the scrolling container. */}
          {/* Using 'sticky left-0' ensures the text stays visually centered in the viewport column when horizontally scrolled. */}
          {isEmpty && (
            // Class explanation:
            // sticky bottom-0 left-0: Makes it stick to the bottom-left of the scroll container.
            // -mt-6 -translate-y-28.5: These are used to manually push it up into the vertical center
            //                         of the large empty TableCell (h-60) above it.
            // px-4 text-center: Ensures it is visually centered horizontally in the *visible* column.
            <div className='sticky bottom-0 left-0 -mt-6 -translate-y-28.5 px-4 text-center'>
              Belum ada data.
            </div>
          )}
        </div>

        {/* --- Pagination Footer --- */}
        {!isEmpty && (
          <div className='mt-6 flex flex-col flex-wrap justify-between gap-3 lg:flex-row lg:items-center'>
            <div className='grow text-sm opacity-60'>
              {/* Display Logic: Shows "X to Y from Z data" */}
              {(paginationDataText || `Menampilkan %x hingga %y dari %z data`)
                .replace(/%x/g, String((page - 1) * perPage + 1))
                .replace(/%y/g, String(Math.min(page * perPage, total)))
                .replace(/%z/g, String(total))}
            </div>
            <div className='-mx-4 flex justify-between gap-4 first:grow'>
              {/* Previous Page Button */}
              <Button
                variant='ghost'
                size='icon'
                disabled={!canPrev}
                onClick={() =>
                  router.push(
                    qstring(pathname, {
                      ...Object.fromEntries(searchParams),
                      [pageKey]: page - 1,
                    }),
                    { scroll }
                  )
                }
              >
                <ChevronLeft />
              </Button>
              <div className='flex flex-nowrap items-center gap-3'>
                <TableViewPaginationInput
                  {...{ page, totalPages, pageKey, scroll, keepInputFocus }}
                />
                <div className='whitespace-nowrap opacity-60'>dari {totalPages}</div>
              </div>
              {/* Next Page Button */}
              <Button
                variant='ghost'
                size='icon'
                disabled={!canNext}
                onClick={() =>
                  router.push(
                    qstring(pathname, {
                      ...Object.fromEntries(searchParams),
                      [pageKey]: page + 1,
                    }),
                    { scroll }
                  )
                }
              >
                <ChevronRight />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export type { TableViewProps, TableViewOptions, TableViewPaginationInputProps }

export { TableView }

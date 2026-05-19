'use client'

import type { DatePickerProps } from '~/types'
import type { ButtonProps } from '~/components/button'
import type { ColumnDef, Row, RowData, TableOptions } from '@tanstack/react-table'
import { Fragment, useCallback, useEffect, useRef, useState, useTransition } from 'react'
import { usePathname, useSearchParams, useRouter } from 'next/navigation'
import { ChevronLeft, ChevronRight, LoaderCircle, SlidersHorizontal } from 'lucide-react'
import { default as customParseFormat } from 'dayjs/plugin/customParseFormat'
import { default as dayjs } from 'dayjs'
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table'
import { cn, without, qstring, omit } from '~/lib/utils'
import { DEBOUNCED_MS } from '~/constants'
import { DatePicker } from '~/compounds/picker/date-picker'
import { Tooltip, TooltipContent, TooltipTrigger } from '~/components/tooltip'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '~/components/table'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '~/components/select'
import { Popover, PopoverContent, PopoverTrigger } from '~/components/popover'
import { Input } from '~/components/input'
import { Icon } from '~/components/icon'
import { Combobox } from '~/components/combobox'
import { Button } from '~/components/button'

// --- Default Configuration ---

const DEFAULT_CONFIG = {
  TOOLTIP_CELL_IDS: ['name'],
  PAGINATION_TEXT: `Menampilkan %x hingga %y dari %z data`,
  PAGINATION_SEARCH_PARAMS: {
    pageKey: 'page',
    perPageKey: 'perPage',
    totalKey: 'total',
    totalPagesKey: 'totalPages',
    searchKey: 'q',
  },
}

// --- Type Definitions ---
declare module '@tanstack/react-table' {
  interface ColumnMeta<TData extends RowData, TValue> {
    _?: TData | TValue | undefined
    className?: HTMLElement['className']
  }
}

interface TableViewProps<TData, TValue> extends TableViewOptions {
  /**
   * Column definitions for react-table
   */
  columns: ColumnDef<TData, TValue>[]
  /**
   * Main data for your table operation
   */
  data?: TData[]
  /**
   * Allows passing extra react-table options
   */
  options?: Omit<TableOptions<TData>, 'data' | 'columns' | 'getCoreRowModel'>
  /**
   * Pagination option
   */
  pagination?: TableViewOptionsPagination
  /**
   * Input element props
   * @default {}
   */
  search?: Omit<TableViewSearchProps, 'scroll' | 'keepInputFocus' | 'pageKey' | 'searchKey'>
  /**
   * Tooltip div element props, `line-clamp-1` if `tooltipCellId` matches the id
   * @default {className:'line-clamp-1'}
   */
  tooltip?: TableViewOptionsTooltip
  /**
   * Filter group
   */
  filter?: Omit<TableViewOptionsFilter, 'pageKey' | 'scroll'>
  /**
   * Show Row Number
   */
  insertRowNumber?: boolean
  /**
   * Table Custom Sub Component
   */
  renderSubComponent?: React.FC<{ row: Row<TData> }>
  subRowClassName?: HTMLElement['className']
  /**
   * Export Callback
   */
  exports?: ButtonProps & { onErrorCallback?: (cause: unknown) => void }
}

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
   * @default true
   */
  keepInputFocus?: boolean
}

interface TableViewOptionsPagination {
  /**
   * Object containing pagination metadata (page, total, etc.)
   * @default {page,perPage,total,totalPages,q}
   */
  searchParams?: object
  /**
   * Showing data text in table pagination
   * @default 'Menampilkan %x hingga %y dari %z data'
   */
  label?: string
  /**
   * The query string key option
   */
  keyString?: {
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
    searchKey?: string
  }
}

interface TableViewOptionsTooltip extends React.ComponentPropsWithRef<'div'> {
  /**
   * Show tooltip if text content is overlapping the table cell
   * @default '[name]'
   */
  cellIds?: string[]
}

interface TableViewSearchProps
  extends
    Omit<React.ComponentPropsWithRef<'input'>, 'name' | 'onChange'>,
    Pick<TableViewOptions, 'scroll' | 'keepInputFocus'>,
    Partial<
      Pick<Required<Required<TableViewOptionsPagination>['keyString']>, 'pageKey' | 'searchKey'>
    > {
  /**
   * Placeholder icon for table search. Only work if `searchProps` defined
   */
  icon?: React.ReactNode
}

interface TableViewPageInputProps
  extends
    Pick<TableViewOptions, 'scroll' | 'keepInputFocus'>,
    Pick<Required<Required<TableViewOptionsPagination>['keyString']>, 'pageKey'> {
  page: number
  totalPages: number
}

interface TableViewTextTooltipProps extends React.ComponentPropsWithRef<'div'> {
  /**
   * If true, enables logic to show a tooltip *only* when the
   * text overflows and is truncated.
   * @default false
   */
  tooltipOnOverflow?: boolean
}

interface TableViewOptionsFilterGroupBase {
  key: string
  title?: string
  placeholder?: {
    /**
     * @deprecated Use combobox props instead
     * filter={{ combobox: { commandInput: { placeholder: 'Cari Status...' } } }}
     */
    search?: string
    select?: string
  }
}

type TableViewOptionsFilterGroup =
  // DEFAULT -> combobox
  | (TableViewOptionsFilterGroupBase & {
      type?: 'combobox'
      items: { value: string; label: string }[]
      combobox?: Partial<React.ComponentProps<typeof Combobox>>
    })

  // SELECT
  | (TableViewOptionsFilterGroupBase & {
      type: 'select'
      items: { value: string; label: string }[]
      select?: Partial<React.ComponentProps<typeof Select>> & { placeholder?: string }
    })

  // CALENDAR
  | (TableViewOptionsFilterGroupBase & {
      type: 'calendar'
      calendar?: Partial<DatePickerProps<'single'> & { format?: string }>
    })

interface TableViewOptionsFilter
  extends
    Pick<TableViewOptions, 'scroll'>,
    Partial<Pick<Required<Required<TableViewOptionsPagination>['keyString']>, 'pageKey'>> {
  groups?: TableViewOptionsFilterGroup[]
  popover?: React.ComponentProps<typeof Popover>
  popoverContent?: React.ComponentProps<typeof PopoverContent>
  popoverTrigger?: React.ComponentProps<typeof PopoverTrigger>
}

// --- Component: TableViewTextTooltip

/**
 * A wrapper component that displays a tooltip ONLY when its
 * text content overflows and is truncated by `line-clamp-1`.
 * This prevents unnecessary tooltips for short text.
 */
function TableViewTextTooltip({
  children,
  className,
  ref,
  tooltipOnOverflow = false,
  ...props
}: TableViewTextTooltipProps) {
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

// --- Component: TableViewPageInput ---

/**
 * Handles the input field for manually jumping to a page number.
 * It manages its own local state which syncs to the URL parameter on form submission.
 */
function TableViewPageInput({
  page,
  totalPages,
  pageKey = '',
  scroll,
  keepInputFocus,
}: TableViewPageInputProps) {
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

        // Merge existing search params with the new 'page' value
        const payload = {
          ...Object.fromEntries(searchParams),
          [pageKey]: selectedPage,
        }

        // 3. Navigation: Update the URL query string to trigger a new data fetch.
        router.push(qstring(pathname, selectedPage === 1 ? without(payload, [pageKey]) : payload), {
          scroll,
        })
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

// --- Component: TableViewSearch ---

function TableViewSearch({
  icon,
  scroll,
  keepInputFocus,
  pageKey = '',
  searchKey = '',
  ...props
}: TableViewSearchProps) {
  const searchParams = useSearchParams()
  const query = searchParams.get(searchKey) ?? ''
  const router = useRouter()
  const pathname = usePathname()
  const [inputValue, setInputValue] = useState(query)
  const [isPending, startTransition] = useTransition()
  const debouncedRef = useRef<ReturnType<typeof setTimeout>>(void 0)
  const lastQueryRef = useRef(query)
  const searchQueryValue = useRef((value: string, qs: typeof searchParams) => {
    const text = value.trim()
    const payload = {
      ...without(Object.fromEntries(qs), [pageKey]),
      [searchKey]: text,
    }

    if (!keepInputFocus && document.activeElement instanceof HTMLInputElement) {
      document.activeElement.blur()
    }

    lastQueryRef.current = text
    router.push(qstring(pathname, !text && searchKey ? without(payload, [searchKey]) : payload), {
      scroll,
    })
  })

  // Only sync if URL query externally changed
  useEffect(() => {
    if (query !== lastQueryRef.current) {
      setInputValue(query)
      lastQueryRef.current = query
    }
  }, [query])

  return (
    <form
      data-slot='table-search-form'
      className='relative flex max-w-63.5 grow items-center justify-end @max-[496px]/table-container:max-w-full'
      onSubmit={(e) => {
        e.preventDefault()

        if (inputValue === query) {
          return
        }

        clearTimeout(debouncedRef.current)
        startTransition(() => searchQueryValue.current(inputValue, searchParams))
      }}
    >
      {isPending && (
        <Button disabled variant='ghost' className='absolute right-1 size-8 animate-spin'>
          <LoaderCircle />
        </Button>
      )}
      <Input
        {...props}
        type='search'
        name='table-search'
        data-slot='table-search-input'
        className={cn(isPending ? 'pr-9' : '')}
        value={inputValue}
        onChange={(e) => {
          const value = e.target.value

          clearTimeout(debouncedRef.current)
          setInputValue(value)

          // Prevent before start transition is called
          if (query === value) {
            return
          }

          debouncedRef.current = setTimeout(
            () => startTransition(() => searchQueryValue.current(value, searchParams)),
            DEBOUNCED_MS
          )
        }}
        autoComplete={props?.autoComplete ?? 'off'}
      />
      {icon}
    </form>
  )
}

// --- Component: TableViewFilter, TableViewFilterResolver ---

function TableViewFilterResolver(
  props: Pick<TableViewOptionsFilter, 'pageKey' | 'scroll'> &
    TableViewOptionsFilterGroup & { paramsKey: string }
) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Custom format required
  dayjs.extend(customParseFormat)

  const { paramsKey: key, placeholder, pageKey = '', scroll, type } = props
  const paramValue = searchParams.get(key)

  if (type === 'calendar') {
    const { calendar = {} } = props
    const { format = 'YYYY-MM-DD', selected, onSelect, defaultMonth } = calendar
    const rawValue = paramValue ? dayjs(paramValue, format).toDate() : void 0

    return (
      <DatePicker
        {...calendar}
        required
        mode='single'
        popoverTrigger={{
          children: placeholder?.select,
          ...calendar?.popoverTrigger,
        }}
        selected={selected ?? rawValue}
        defaultMonth={defaultMonth ?? selected ?? rawValue ?? new Date()}
        onSelect={
          onSelect ??
          ((value: Date) => {
            const isCurrentDate = dayjs(paramValue, format).isSame(value)
            const payload = without(
              {
                ...Object.fromEntries(searchParams),
                [key]: dayjs(value).format(format),
              },
              [pageKey]
            )

            router.push(
              qstring(pathname, isCurrentDate || !value ? without(payload, [key]) : payload),
              {
                scroll,
              }
            )
          })
        }
      />
    )
  }

  if (type === 'select') {
    const { select, items, placeholder } = props
    // const { placeholder = 'Pilih' } = select
    return (
      <Select
        {...without({ ...select }, ['placeholder'])}
        value={select?.value ?? searchParams.get(key) ?? ''}
        onValueChange={
          select?.onValueChange ??
          ((value) => {
            const payload = without({ ...Object.fromEntries(searchParams), [key]: value }, [
              pageKey,
            ])

            router.push(qstring(pathname, !value ? without(payload, [key]) : payload), {
              scroll,
            })
          })
        }
      >
        <SelectTrigger className='w-full'>
          <SelectValue placeholder={placeholder?.select ?? 'Pilih'} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item, key) => (
              <SelectItem key={key} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    )
  }

  const { combobox, items } = props

  return (
    <Combobox
      {...without({ ...combobox }, ['items'])}
      command={{ defaultValue: searchParams.get(key) ?? '-' }}
      items={items}
      popoverTrigger={{ children: placeholder?.select, ...combobox?.popoverTrigger }}
      popoverContent={{
        ...combobox?.popoverContent,
        className: cn('w-92 max-w-[calc(100vw-88px)]', combobox?.popoverContent?.className),
      }}
      selected={combobox?.selected ?? searchParams.get(key) ?? ''}
      onSelect={
        combobox?.onSelect ??
        ((value) => {
          const payload = without({ ...Object.fromEntries(searchParams), [key]: value }, [pageKey])

          router.push(qstring(pathname, !value ? without(payload, [key]) : payload), {
            scroll,
          })
        })
      }
    />
  )
}

function TableViewFilter({ groups = [], pageKey = '', scroll, ...props }: TableViewOptionsFilter) {
  const { popover, popoverContent, popoverTrigger } = { ...props }
  const [localOpen, setLocalOpen] = useState(popover?.open ?? false)
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const groupKeys = groups.map((group) => group.key)
  const activeFilterLength = groupKeys.map((key) => !!searchParams.get(key)).filter(Boolean).length
  const open = popover?.open ?? localOpen
  const onOpenChange = popover?.onOpenChange ?? setLocalOpen

  return (
    <Popover {...popover} open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        <Button
          variant='outline'
          {...popoverTrigger}
          className={cn('hover:*:last:bg-background font-normal', popoverTrigger?.className)}
        >
          <SlidersHorizontal />
          <span className='@max-[496px]/table-container:sr-only'>
            {popoverTrigger?.children ?? 'Filter'}
          </span>
          <span
            className={cn(
              'bg-secondary flex h-5 min-w-5 items-center justify-center rounded p-1 text-sm',
              !activeFilterLength && 'hidden'
            )}
          >
            {activeFilterLength}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        {...popoverContent}
        collisionPadding={popoverContent?.collisionPadding ?? 28}
        className={cn(
          'flex w-100 max-w-[calc(100vw-56px)] flex-col gap-6',
          popoverContent?.className
        )}
      >
        <div className='flex items-center justify-between gap-3'>
          <p>{`${activeFilterLength} Filter yang diterapkan`}</p>
          <Button
            disabled={!activeFilterLength}
            variant='outline'
            className='font-normal'
            onClick={() => {
              onOpenChange?.(false)
              router.push(
                qstring(
                  pathname,
                  omit(
                    Object.fromEntries(searchParams),
                    groups.map((group) => group.key)
                  )
                )
              )
            }}
          >
            Hapus Filter
          </Button>
        </div>
        {groups.map(({ key, title, ...group }) => {
          return (
            <div key={key} className='flex flex-col gap-2'>
              <p className='font-semibold'>{title}</p>
              <TableViewFilterResolver
                key={key}
                paramsKey={key}
                {...{ ...group, pageKey, scroll }}
              />
            </div>
          )
        })}
      </PopoverContent>
    </Popover>
  )
}

// --- Main Component: TableView ---

/**
 * A reusable table component built on `@tanstack/react-table` that integrates with Next.js App Router for URL-based pagination.
 * It's designed to be flexible with different API response structures via customizable key props.
 */
function TableView<TData, TValue>({
  data = [],
  columns,
  options,
  pagination,
  tooltip,
  search,
  filter,
  scroll = false,
  keepInputFocus = true,
  beforeSearchBar,
  exports,
  insertBefore,
  insertRowNumber = true,
  renderSubComponent: SubComponent,
  subRowClassName,
}: TableViewProps<TData, TValue>) {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()

  // Setup pagination
  const paginationParams = pagination?.searchParams
  const { pageKey, perPageKey, totalKey, totalPagesKey, searchKey } = {
    ...DEFAULT_CONFIG.PAGINATION_SEARCH_PARAMS,
    ...pagination?.keyString,
  }

  // Define fallback and speads to listen the value
  const { cellIds, ...tooltipProps } = { cellIds: DEFAULT_CONFIG.TOOLTIP_CELL_IDS, ...tooltip }
  const { icon, ...searchProps } = { ...search }
  const exportButton = { ...exports }
  const additionalRowNumber = insertRowNumber
    ? [
        {
          id: 'no',
          header: () => 'No',
          size: 50,
        },
      ]
    : []
  const [isLoadingExport, setIsLoadingExport] = useState(false)

  // Hook to create the core table instance from @tanstack/react-table
  const table = useReactTable({
    ...options,
    data,
    columns: [...additionalRowNumber, ...columns],
    getCoreRowModel: getCoreRowModel(),
  })

  // --- Pagination Data Extraction and Validation ---
  // Use the provided keys to safely extract and convert potential string values from 'pagination.searchParams' object to numbers.
  const page = +(searchParams.get(pageKey) ?? 1)
  const perPage = +(searchParams.get(perPageKey) ?? 10)
  const total = +(paginationParams?.[totalKey as keyof typeof paginationParams] ?? -1)
  const totalPages = +(paginationParams?.[totalPagesKey as keyof typeof paginationParams] ?? 1)

  // Guardrail for bad data: Throw an error if any value isn't a valid number.
  if (isNaN(page) || isNaN(perPage) || isNaN(total) || isNaN(totalPages)) {
    throw new Error(`Type error: pagination keys contain unexpected strings or invalid data.`)
  }

  // Derived state for pagination controls
  const isEmpty = !table.getRowModel().rows?.length
  const canPrev = page > 1
  const canNext = page < totalPages
  const hasRowNumber = !!table.getAllColumns().find((col) => col.id === 'no')

  const isPreviousRowExpanded = useCallback(
    (index: number) => !!table.getRowModel().rows[index - 1]?.getIsExpanded(),
    [table]
  )

  useEffect(() => {
    if (totalPages < 1 || page <= totalPages) {
      return
    }

    router.replace(
      qstring(pathname, { ...omit(Object.fromEntries(searchParams), ['page']), page: totalPages })
    )
  }, [page, pathname, router, searchParams, totalPages])

  // --- Render ---
  return (
    <div data-slot='table-container' className='@container/table-container flex flex-col gap-5'>
      {(!!insertBefore ||
        !!beforeSearchBar ||
        !!filter?.groups?.length ||
        !!Object.keys(exportButton).length ||
        !!Object.keys(searchProps).length) && (
        <div className='flex flex-row justify-between gap-2 *:gap-2 @max-[496px]/table-container:flex-col'>
          {insertBefore}
          <div className='@container/table-header flex grow justify-end'>
            {exports && (
              <Button
                variant='secondary'
                {...exportButton}
                onClick={async (event) => {
                  const callbackFn = exportButton.onClick?.(event)

                  if (event.defaultPrevented) {
                    return
                  }

                  setIsLoadingExport(true)

                  try {
                    await Promise.resolve(callbackFn)
                  } catch (error) {
                    exportButton.onErrorCallback?.(error)
                  }

                  setIsLoadingExport(false)
                }}
                disabled={exportButton.disabled ?? isLoadingExport}
              >
                {isLoadingExport ? (
                  <LoaderCircle className='animate-spin' size={16} />
                ) : (
                  <Icon type='Ikon Ekspor' size={16} />
                )}
                <span className='@max-[496px]/table-container:sr-only'>Ekspor</span>
              </Button>
            )}
            {filter?.groups?.length && <TableViewFilter {...filter} {...{ pageKey, scroll }} />}
            {beforeSearchBar}
            {!!Object.keys(searchProps).length && (
              <TableViewSearch
                {...searchProps}
                {...{ pageKey, searchKey, icon, scroll, keepInputFocus }}
              />
            )}
          </div>
        </div>
      )}
      <div className='before:bg-secondary before:border-border relative before:absolute before:top-0 before:right-0 before:left-0 before:h-15 before:rounded-tl-sm before:rounded-tr-sm before:border-b'>
        {/* This div handles horizontal scrolling (overflow-x-auto) on small screens. */}
        <div className='relative min-h-60 overflow-x-auto in-[table]:rounded-br-md in-[table]:rounded-bl-md'>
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
                      className={header.column.columnDef.meta?.className}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody className='in-[table]:bg-background'>
              {/* Renders the data rows */}
              {!isEmpty ? (
                table.getRowModel().rows.map((row, index) => {
                  const rowNumber = (page - 1) * perPage + (index + 1)

                  return (
                    <Fragment key={row.id}>
                      <TableRow
                        data-state={row.getIsSelected() && 'selected'}
                        className={cn(
                          row.getIsExpanded() && 'border-b-none',
                          isPreviousRowExpanded(row.index) && 'border-t-0!'
                        )}
                      >
                        {row.getVisibleCells().map((cell) => (
                          <TableCell key={cell.id}>
                            <TableViewTextTooltip
                              {...tooltipProps}
                              tooltipOnOverflow={cellIds
                                .map((s) => s.toLowerCase())
                                .includes(cell.column.id.toLowerCase())}
                            >
                              {cell.column.id === 'no'
                                ? rowNumber
                                : flexRender(cell.column.columnDef.cell, cell.getContext())}
                            </TableViewTextTooltip>
                          </TableCell>
                        ))}
                      </TableRow>
                      {row.getIsExpanded() && SubComponent && (
                        <TableRow
                          className={cn(
                            'border-none bg-zinc-200 dark:bg-zinc-900',
                            subRowClassName
                          )}
                        >
                          {hasRowNumber && <TableCell />}
                          <TableCell colSpan={row.getVisibleCells().length - +hasRowNumber}>
                            <SubComponent row={row} />
                          </TableCell>
                        </TableRow>
                      )}
                    </Fragment>
                  )
                })
              ) : (
                // Renders a large empty cell when there's no data.
                // The actual "Belum ada data." text is rendered separately below for positioning control.
                <TableRow className='border-b-0!'>
                  <TableCell colSpan={columns.length + +hasRowNumber} className='h-60' />
                </TableRow>
              )}
            </TableBody>
          </Table>

          {/* --- "No Data" Message Positioning Trick --- */}
          {/* This element is positioned outside the TableBody but inside the scrolling container. */}
          {/* Using 'sticky left-0' ensures the text stays visually centered in the viewport column when horizontally scrolled. */}
          {isEmpty && (
            <div className='text-muted-foreground sticky bottom-0 left-0 -mt-6 -translate-y-29 px-4 text-center'>
              Belum ada data.
            </div>
          )}
        </div>

        {/* --- Pagination Footer --- */}
        {!!paginationParams && !isEmpty && (
          <div className='mt-6 flex flex-col flex-wrap justify-between gap-3 lg:flex-row lg:items-center'>
            <div className='grow text-sm opacity-60'>
              {/* Display Logic: Shows "X to Y from Z data" */}
              {(pagination?.label ?? DEFAULT_CONFIG.PAGINATION_TEXT)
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
                onClick={() => {
                  const whereTo = page - 1
                  const payload = {
                    ...Object.fromEntries(searchParams),
                    [pageKey]: page - 1,
                  }

                  router.push(
                    qstring(pathname, whereTo === 1 ? without(payload, [pageKey]) : payload),
                    { scroll }
                  )
                }}
              >
                <ChevronLeft />
              </Button>
              <div className='flex flex-nowrap items-center gap-3'>
                <TableViewPageInput {...{ page, totalPages, pageKey, scroll, keepInputFocus }} />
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

export type {
  TableViewProps,
  TableViewOptions,
  TableViewOptionsPagination,
  TableViewOptionsTooltip,
  TableViewSearchProps,
  TableViewPageInputProps,
  TableViewTextTooltipProps,
  TableViewOptionsFilter,
}

export { TableView }

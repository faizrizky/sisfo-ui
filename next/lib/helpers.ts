import type { Pagination } from '@/types'

export async function mockPaginationData<T extends { id: string | number; name?: string }[]>(
  data: T,
  searchParams?: Pagination
) {
  await new Promise((res) => setTimeout(res, 100))

  const currentPage = searchParams?.page && !isNaN(+searchParams.page) ? +searchParams.page : 1
  const currentLimit = searchParams?.perPage && !isNaN(+searchParams.perPage) ? +searchParams.perPage : 10 // prettier-ignore
  const currentSearch = searchParams?.q

  // Filter
  const filtered = Array.from({ length: 10 }, () => data)
    .flat()
    .filter((item) =>
      currentSearch && item.name
        ? item.name
            .toLowerCase()
            .split(' ')
            .some((query) => query.startsWith(currentSearch.toLowerCase()))
        : true
    )

  // Remap
  const startIndex = (currentPage - 1) * currentLimit
  const endIndex = startIndex + currentLimit
  const remapped = filtered.slice(startIndex, endIndex).map((item, index) => ({
    ...item,
    id: `${startIndex + index + 1}`,
  }))

  return {
    ...searchParams,
    page: currentPage,
    perPage: currentLimit,
    total: data.length ? filtered.length : -1,
    totalPages: Math.ceil(filtered.length / currentLimit),
    data: remapped,
  }
}

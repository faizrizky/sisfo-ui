import type { Pagination, FieldOption } from '~/types'
import type { SidebarLayoutOption } from '~/compounds/sidebar/sidebar-layout'
import { joinPaths } from '~/lib/utils'

function createPagination<T = null>({ data, ...pagination }: Pagination<T>) {
  const { page = 1, perPage = 10, total = -1, totalPages = 1, ...rest } = { ...pagination }
  return { page, perPage, total, totalPages, data, ...rest }
}

function collectOpenAccordions(navs: SidebarLayoutOption[], currentPath: string): string[] {
  const result: string[] = []

  /**
   * Recursively traverses the navigation items.
   * @param items - The navigation items to traverse.
   * @param currentRootPath - The absolute path of the parent item.
   * @param parentAccordionValues - An array of accordion values (item.path) for all ancestors.
   */
  function traverse(
    items: SidebarLayoutOption[],
    currentRootPath: string,
    parentAccordionValues: string[]
  ) {
    for (const item of items) {
      const { path: itemPath, exact = false, child } = item

      // Build the full, absolute path for the current item
      const fullPath = (exact ? itemPath : joinPaths(currentRootPath, itemPath)) || '/'

      // Check if the current route matches or is a child of this item's path
      const match = exact ? currentPath === fullPath : currentPath.startsWith(fullPath)

      // If it's a match, we know all its parent accordions must be open.
      if (match) {
        result.push(...parentAccordionValues)

        // If the matched item is *itself* an accordion (has children),
        // it also needs to be added to the open list.
        if (child && child.length > 0) {
          result.push(itemPath)
        }
      }

      // Continue traversing children, passing the new full path and parent list
      if (child && child.length > 0) {
        traverse(child, fullPath, [...parentAccordionValues, itemPath])
      }
    }
  }

  // Start traversal from the root
  traverse(navs, '', [])

  // Return the unique list of accordion values (item.path) to be open
  return Array.from(new Set(result))
}

function filterByQuery<T extends FieldOption>(query: string, array: T[]) {
  // 1. Trim whitespace and convert to lowercase for case-insensitivity
  const cleanQuery = query.trim().toLowerCase()

  // Return the original array if the query is empty
  if (!cleanQuery) return array

  return array.filter((item) => {
    const cleanLabel = item.label.toLowerCase()

    // 2. Check if the whole label starts with the query
    const startsAtBeginning = cleanLabel.startsWith(cleanQuery)

    // 3. Check if any word inside the label starts with the query
    // (by looking for a space followed exactly by the query)
    const startsAtWordBoundary = cleanLabel.includes(` ${cleanQuery}`)

    // 4. Has more than or equal with 3 word, then start looking for its char
    const includesQuery = cleanQuery.length >= 3 ? cleanLabel.includes(cleanQuery) : false

    return startsAtBeginning || startsAtWordBoundary || includesQuery
  })
}

function formatDuration(duration: number): string {
  const totalSeconds = Math.floor(duration)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const pad = (num: number) => String(num).padStart(2, '0')

  if (hours > 0) return `${hours}:${pad(minutes)}:${pad(seconds)}`
  return `${pad(minutes)}:${pad(seconds)}`
}

function toggleVideoState(video: HTMLVideoElement | null, state?: 'pause' | 'play') {
  if (!video) return

  const isPlaying = !video.paused && !video.ended && video.readyState > 2
  const action = state ?? (isPlaying ? 'pause' : 'play')

  if (action !== 'play') {
    return video.pause()
  }

  // Catch autoplay blocks
  video.play().catch((e) => console.log(e))
}

export { filterByQuery, createPagination, collectOpenAccordions, toggleVideoState, formatDuration }

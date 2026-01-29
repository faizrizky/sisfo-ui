import type { Pagination } from '~/types/global'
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

function downloadExport(blob: Blob, fileName = 'Filename.pdf') {
  const href = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = href
  link.download = fileName

  // Insert to DOM and auto click
  document.body.appendChild(link)
  link.click()

  // Clean up
  document.body.removeChild(link)
  URL.revokeObjectURL(href)
}

export { createPagination, collectOpenAccordions, downloadExport }

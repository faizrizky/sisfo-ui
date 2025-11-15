/**
 * In Next.js 13+ (App Router), components are server-first by default.
 * When you need client-side interactivity (hooks, state, events),
 * it’s better to put that logic in a separate file named client.tsx.
 * This keeps a clean separation between data fetching (server) and UI behavior (client).
 */
import type { ResponseNext, Pagination } from '@sisfo-remake/ui/lib/type'
import { Container } from '@sisfo-remake/ui/container'
import { getStudents } from '@/feat/student/api'
import { TableClient } from '@/app/(protected)/components/table/client'

// ✅ [Rule: Match page name with folder name]
//
// Write your function (page) name to mirror your last route folder name.
// This improves readability and helps others quickly understand
// which route this page file belongs to.
//
// For example:
// Route: /components/table → Function: TablePage()
// Route: /users/list → Function: ListPage()
//
// ⚠️ Even if your route folder uses a non-English name (e.g. `/mahasiswa/daftar`),
//     your function name MUST still be written in English.
//     → Example: /mahasiswa/daftar → Function: StudentsListPage()
//
// Reason:
// 1. English naming keeps your code consistent and universal across developers.
// 2. It prevents confusion when working in international teams.
// 3. Code is a shared language — English is the standard in the global dev community.
//
// Following this rule makes your project clean, predictable, and easy to maintain.
export default async function TablePage(props: ResponseNext<unknown, Pagination>) {
  const searchParams = await props.searchParams
  const { data: students } = await getStudents(searchParams)

  return (
    <Container>
      <TableClient {...students} />
    </Container>
  )
}

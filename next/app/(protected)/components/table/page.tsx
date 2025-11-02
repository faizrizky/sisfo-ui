import type { Pagination } from '@/types'
import { Container } from '@sisfo-remake/ui/container'
import { TableClient } from '@/app/(protected)/components/table/client'
import { getStudents } from '@/actions/student'

interface NextPagination<P = object, S = object> {
  params: Promise<P>
  searchParams: Promise<S & Pagination>
}

export default async function TablePage(props: NextPagination) {
  const searchParams = await props.searchParams
  const getStudentTable = await getStudents(searchParams)

  return (
    <Container>
      <TableClient {...getStudentTable} />
    </Container>
  )
}

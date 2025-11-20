import type { ResponseNext, Pagination } from '@sisfo-remake/ui/lib/type'
import { Container } from '@sisfo-remake/ui/container'
import { getStudents } from '@/feat/student/api'
import { TableClient } from '@/app/(protected)/components/expanded-rows/client'

export default async function TablePage(props: ResponseNext<unknown, Pagination>) {
  const searchParams = await props.searchParams
  const { data: students } = await getStudents(searchParams)

  return (
    <Container>
      <TableClient {...students} />
    </Container>
  )
}

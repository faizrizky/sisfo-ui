import { Container } from '@sisfo-remake/ui/container'
import { default as TableClient } from '@/app/(protected)/components/table/client'
import { getStudents } from '@/actions/student'

interface NextPagination<P = object, S = object> {
  params: Promise<P>
  searchParams: Promise<
    S & {
      page?: string
      limit?: string
    }
  >
}

export default async function TablePage(props: NextPagination) {
  const searchParams = await props.searchParams
  const { items: students, pagination } = await getStudents({ pagination: searchParams })

  return (
    <Container>
      <TableClient {...{ students, pagination }} />
    </Container>
  )
}

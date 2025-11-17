import type { CellContext, ColumnDef } from '@tanstack/react-table'
import type { Student } from '@/feat/student/dto'
import { default as Link } from 'next/link'
import { ButtonGroup } from '@sisfo-remake/ui/button-group'
import { Button } from '@sisfo-remake/ui/button'
import { Routes } from '@/config'

const StudentProfileAction: React.FC<CellContext<Student, unknown>> = ({ row }) => {
  return (
    <ButtonGroup>
      <Button variant='outline' asChild role='button' tabIndex={0}>
        <Link href={`${Routes.Student}/${row.original.id}`} scroll={false}>
          View
        </Link>
      </Button>
      <Button variant='outline' asChild role='button' tabIndex={0}>
        <Link href={`${Routes.Student}/${row.original.id}/edit`} scroll={false}>
          Edit
        </Link>
      </Button>
    </ButtonGroup>
  )
}

const StudentProfileStatuses: React.FC<CellContext<Student, unknown>> = ({ row }) => {
  return (
    <span className='bg-primary text-primary-foreground rounded px-2 py-1 whitespace-nowrap'>
      {row.original.email}
    </span>
  )
}

const studentProfileColumn: ColumnDef<Student>[] = [
  {
    accessorKey: 'name',
    header: () => 'Name',
    size: 275,
  },
  {
    accessorKey: 'role',
    header: () => 'Role',
    size: 275,
  },
  {
    accessorKey: 'company',
    header: () => 'Company',
    size: 275,
  },
  {
    accessorKey: 'age',
    header: () => 'Age',
    size: 275,
  },
  {
    accessorKey: 'email',
    header: () => 'Email Address',
    size: 150,
    cell: StudentProfileStatuses,
  },
  {
    accessorKey: 'action',
    header: () => 'Aksi',
    size: 150,
    cell: StudentProfileAction,
  },
]

export { studentProfileColumn }

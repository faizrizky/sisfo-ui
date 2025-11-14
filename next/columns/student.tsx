import type { CellContext, ColumnDef } from '@tanstack/react-table'
import type { Student } from '@/feat/student/dto'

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
    accessorKey: 'jobsRole',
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
  },
]

export { studentProfileColumn }

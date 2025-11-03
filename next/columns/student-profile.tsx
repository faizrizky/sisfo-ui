import type { CellContext, ColumnDef } from '@tanstack/react-table'
import type { StudentProfile } from '@/feat/student/type'

const StudentProfileStatuses: React.FC<CellContext<StudentProfile, unknown>> = ({ row }) => {
  return (
    <span className='bg-primary text-primary-foreground rounded px-2 py-1 whitespace-nowrap'>
      {row.original.profileStatus}
    </span>
  )
}

const studentProfileColumn: ColumnDef<StudentProfile>[] = [
  {
    accessorKey: 'id',
    header: () => 'No',
    size: 50,
  },
  {
    accessorKey: 'name',
    header: () => 'Nama',
    size: 275,
  },
  {
    accessorKey: 'type',
    header: () => 'Tipe',
    size: 275,
  },
  {
    accessorKey: 'category',
    header: () => 'Kategori',
    size: 275,
  },
  {
    accessorKey: 'updatedBy',
    header: () => 'Diperbarui oleh',
    size: 275,
  },
  {
    accessorKey: 'profileStatus',
    header: () => 'Status Profil',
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

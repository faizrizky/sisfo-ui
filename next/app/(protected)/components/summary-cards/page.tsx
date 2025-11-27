import { User } from 'lucide-react'
import { Container, SummaryCards } from '@sisfo-remake/ui/src'

const DATA = [
  {
    icon: <User />,
    label: 'Jumlah Calon Siswa',
    value: 10,
  },
  {
    icon: <User />,
    label: 'Jumlah Siswa Lokal',
    value: 10,
  },
  {
    icon: <User />,
    label: 'Jumlah Siswa Lokal',
    value: 10,
  },
  {
    icon: <User />,
    label: 'Jumlah Siswa Internasional',
    value: 10,
  },
  {
    icon: <User />,
    label: 'Jumlah Siswa DIKLN',
    value: 10,
  },
  {
    icon: <User />,
    label: 'Jadwal Ujian Masuk Aktif',
    value: 10,
  },
  {
    icon: <User />,
    label: 'Jadwal Ujian Seleksi Kelas Aktif',
    value: 100,
  },
]

function Dashboard() {
  return (
    <Container
      contentProps={{
        className: 'bg-transparent p-0!',
      }}
    >
      <SummaryCards items={DATA} />
    </Container>
  )
}

export default Dashboard

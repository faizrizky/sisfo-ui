'use client'

import { TableView } from '@sisfo-remake/ui/table-view'
import { Container } from '@sisfo-remake/ui/container'
import { studentProfileColumn } from '@/columns/student-profile'

export default function TablePage() {
  return (
    <Container>
      <TableView
        columns={studentProfileColumn}
        data={[
          {
            id: '1',
            name: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Maxime eum minus cumque facere',
            type: 'Nasional',
            category: '-',
            updatedBy: 'admin1',
            profileStatus: 'Terverifikasi',
          },
          {
            id: '2',
            name: 'Lorem ipsum D. S.',
            type: 'Nasional',
            category: '-',
            updatedBy: 'admin1',
            profileStatus: 'Terverifikasi',
          },
          {
            id: '3',
            name: 'Lorem ipsum D. S.',
            type: 'Nasional',
            category: '-',
            updatedBy: 'admin1',
            profileStatus: 'Terverifikasi',
          },
          {
            id: '4',
            name: 'Lorem ipsum D. S.',
            type: 'Nasional',
            category: '-',
            updatedBy: 'admin1',
            profileStatus: 'Terverifikasi',
          },
          {
            id: '5',
            name: 'Lorem ipsum D. S.',
            type: 'Nasional',
            category: '-',
            updatedBy: 'admin1',
            profileStatus: 'Terverifikasi',
          },
        ]}
      >
        {/*  */}
      </TableView>
    </Container>
  )
}

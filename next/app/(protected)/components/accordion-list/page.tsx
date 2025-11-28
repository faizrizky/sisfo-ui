'use client'

import { default as Link } from 'next/link'
import { AccordionList, Container } from '@sisfo-remake/ui'

const AccourdionContent: React.FC<{ data: { id: number; name: string }[] }> = ({ data }) => {
  return (
    <>
      {data.map(({ id, name }) => (
        <Link className='w-fit hover:underline' href={`/evaluation/${id}`} key={id}>
          {name}
        </Link>
      ))}
    </>
  )
}

const dummy = [
  {
    value: 'kursus',
    title: 'Evaluasi Kursus',
    content: (
      <AccourdionContent
        data={[
          { id: 1, name: 'Evaluasi Reading Comprehension' },
          { id: 2, name: 'Evaluasi Structure & Written Expression - Structure' },
          { id: 3, name: 'Evaluasi Structure & Written Expression - Written Expression' },
          { id: 4, name: 'Evaluasi Pola Soal - Listening Comprehention' },
        ]}
      />
    ),
  },
  {
    value: 'penceramah',
    title: 'Evaluasi Penceramah',
    content: (
      <AccourdionContent
        data={[
          { id: 1, name: 'Evaluasi Penceramah oleh Evaluator' },
          { id: 2, name: 'Evaluasi Penceramah oleh Evaluator' },
          { id: 3, name: 'Evaluasi Penceramah oleh Evaluator' },
          { id: 4, name: 'Evaluasi Penceramah oleh Evaluator' },
        ]}
      />
    ),
  },
]

export default function AccordionListPage() {
  return (
    <Container>
      <AccordionList
        items={dummy}
        accordion={{
          type: 'multiple',
          defaultValue: ['kursus', 'penceramah'],
        }}
        search={{
          placeholder: 'Cari Evaluasi',
        }}
      />
    </Container>
  )
}

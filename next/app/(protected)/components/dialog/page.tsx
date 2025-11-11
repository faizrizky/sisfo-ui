'use client'

import { default as Link } from 'next/link'
import { toast } from 'sonner'
import { Modal, ModalDelete } from '@sisfo-remake/ui/modal'
import { FieldSeparator } from '@sisfo-remake/ui/field'
import { Container } from '@sisfo-remake/ui/container'
import { Button } from '@sisfo-remake/ui/button'

export default function Page() {
  return (
    <Container>
      <div className='flex flex-col gap-6'>
        <div>
          <h2 className='text-xl font-medium'>Modal</h2>
          <FieldSeparator />
          <p>Documentation:</p>
          <Link
            className='text-primary wrap-break-word underline'
            target='_blank'
            href='https://www.radix-ui.com/primitives/docs/components/dialog'
          >
            https://www.radix-ui.com/primitives/docs/components/dialog
          </Link>
          <div className='mt-4 flex flex-wrap gap-2'>
            <Modal
              title={{ children: 'Edit profile' }}
              description={{
                children: 'Make changes to your profile here. Click save when youre done.',
              }}
            >
              <Button>Primary</Button>
            </Modal>
            <ModalDelete>
              <Button variant='destructive'>Delete</Button>
            </ModalDelete>
          </div>
        </div>
        <div>
          <h2 className='text-xl font-medium'>Toast</h2>
          <FieldSeparator />
          <p>
            Documentation: <br />
            <Link
              className='text-primary wrap-break-word underline'
              target='_blank'
              href='https://sonner.emilkowal.ski/toast'
            >
              https://sonner.emilkowal.ski/toast
            </Link>
          </p>
          <div className='mt-4 flex flex-wrap gap-2'>
            <Button variant='outline' onClick={() => toast('Event has been created')}>
              Default
            </Button>
            <Button variant='outline' onClick={() => toast.success('Event has been created')}>
              Success
            </Button>
            <Button
              variant='outline'
              onClick={() => toast.info('Be at the area 10 minutes before the event time')}
            >
              Info
            </Button>
            <Button
              variant='outline'
              onClick={() => toast.warning('Event start time cannot be earlier than 8am')}
            >
              Warning
            </Button>
            <Button variant='outline' onClick={() => toast.error('Event has not been created')}>
              Error
            </Button>
            <Button
              variant='outline'
              onClick={() => {
                toast.promise<{ name: string }>(
                  () =>
                    new Promise((resolve) => setTimeout(() => resolve({ name: 'Event' }), 2000)),
                  {
                    loading: 'Loading...',
                    success: (data) => `${data.name} has been created`,
                    error: 'Error',
                  }
                )
              }}
            >
              Promise
            </Button>
          </div>
        </div>
      </div>
    </Container>
  )
}

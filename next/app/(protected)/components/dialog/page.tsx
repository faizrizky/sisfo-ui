'use client'

import { useState } from 'react'
import { default as Link } from 'next/link'
import { Modal, ModalDelete, FieldSeparator, Container, Button, toast } from '@sisfo-remake/ui/src'

export default function Page() {
  const [open, onOpenChange] = useState(false)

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
              trigger={{ asChild: true }}
              cancel={{ hidden: true }}
              submit={{ hidden: true }}
              root={{ modal: false }}
              description={{
                children: (
                  <>
                    Make changes to your profile here. Click save when youre done.
                    <div className='flex justify-end gap-2'>
                      <Button>Simpan</Button>
                      <Button variant='secondary'>Cancel</Button>
                    </div>
                  </>
                ),
              }}
            >
              <Button>Primary</Button>
            </Modal>
            <ModalDelete trigger={{ asChild: true }}>
              <Button variant='destructive'>Delete</Button>
            </ModalDelete>
            <ModalDelete
              trigger={{ asChild: true }}
              root={{ open, onOpenChange }}
              submit={{
                onClick: async () => {
                  await new Promise((res) => setTimeout(res, 2_000))
                  onOpenChange(false)
                },
              }}
            >
              <Button variant='outline-destructive'>Delete with Promise</Button>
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
            <Button variant='outline' onClick={() => toast.success('Event has been created')}>
              Success
            </Button>
            <Button
              variant='outline'
              onClick={() => toast.info('Be at the area 10 minutes before the event time')}
            >
              Info
            </Button>
            <Button variant='outline' onClick={() => toast.error('Event has not been created')}>
              Error
            </Button>
          </div>
        </div>
      </div>
    </Container>
  )
}

'use client'

import { cn } from './lib/utils'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogFooter,
} from './dialog'
import { Button } from './button'

interface ModalDialogProps {
  root?: React.ComponentProps<typeof Dialog>
  content?: React.ComponentProps<typeof DialogContent>
  trigger?: React.ComponentProps<typeof Button>
  header?: React.ComponentProps<typeof DialogHeader>
  title?: React.ComponentProps<typeof DialogTitle>
  description?: React.ComponentProps<typeof DialogDescription>
  footer?: React.ComponentProps<typeof DialogFooter>
  cancel?: React.ComponentProps<typeof DialogClose>
  children?: React.ReactNode
}

interface ModalProps extends ModalDialogProps {
  withoutX?: boolean
}

function Modal({
  root,
  content,
  trigger,
  header,
  title,
  description,
  footer,
  cancel,
  children,
  withoutX = true,
}: ModalProps) {
  return (
    <Dialog {...root}>
      <DialogTrigger {...trigger} asChild>
        {children}
      </DialogTrigger>
      <DialogContent
        {...content}
        data-without-x={withoutX}
        className={cn(
          'border-primary group max-h-[calc(100vh-32px)] gap-0 overflow-y-auto border-0 border-t-17 p-0',
          content?.className
        )}
      >
        <DialogHeader {...header} className={cn('gap-0', header?.className)}>
          <DialogTitle
            {...title}
            className={cn(
              'bg-secondary sticky top-0 flex h-17.5 items-center justify-center font-bold uppercase',
              title?.className
            )}
          />
          <DialogDescription
            {...description}
            className={cn(
              'text-foreground p-4 pb-0 text-center text-base md:p-6 md:pb-0',
              description?.className
            )}
          />
        </DialogHeader>
        <DialogFooter
          {...footer}
          className={cn(
            'bg-background/70 sticky bottom-0 grid grid-cols-1 rounded-br-md rounded-bl-md p-4 text-base backdrop-blur-lg md:grid-cols-2 md:p-6',
            footer?.className
          )}
        >
          <Button type='submit' className='bg-foreground text-background'>
            Save changes
          </Button>
          <DialogClose {...cancel} asChild>
            <Button variant='outline'>{cancel?.children ?? 'Cancel'}</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function ModalDelete({ children, ...props }: ModalProps) {
  return (
    <Modal
      {...props}
      content={{ className: cn('border-destructive') }}
      title={{ children: 'HAPUS DATA?', ...props.title }}
      description={{
        children: 'Anda akan menghapus data ini secara permanen',
        ...props.description,
      }}
    >
      {children}
    </Modal>
  )
}

export { Modal, ModalDelete }

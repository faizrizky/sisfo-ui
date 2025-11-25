'use client'

import { Trash2 } from 'lucide-react'
import { cn } from '~/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogFooter,
} from '~/components/dialog'
import { Button } from '~/components/button'

interface ModalDialogProps {
  root?: React.ComponentProps<typeof Dialog>
  content?: React.ComponentProps<typeof DialogContent>
  trigger?: React.ComponentProps<typeof Button>
  header?: React.ComponentProps<typeof DialogHeader>
  title?: React.ComponentProps<typeof DialogTitle>
  description?: React.ComponentProps<typeof DialogDescription>
  footer?: React.ComponentProps<typeof DialogFooter>
  cancel?: React.ComponentProps<typeof DialogClose>
  submit?: React.ComponentProps<typeof Button>
  children?: React.ReactNode
  scroller?: React.ComponentProps<'div'>
  wrapper?: React.ComponentProps<'div'>
  centerIcon?: React.ComponentProps<'span'>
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
  submit,
  scroller,
  wrapper,
  centerIcon,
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
        className={cn('group max-h-[calc(100vh-32px)] gap-0 border-0 p-0', content?.className)}
      >
        <div
          {...scroller}
          className={cn(
            'max-h-[inherit] overflow-y-auto rounded-tl-lg rounded-tr-lg',
            scroller?.className
          )}
        >
          <div
            {...wrapper}
            className={cn(
              'text-primary absolute top-0 right-0 left-0 h-4.25 rounded-tl-[inherit] rounded-tr-[inherit] bg-current',
              wrapper?.className
            )}
          >
            {centerIcon && (
              <span
                {...centerIcon}
                className={cn(
                  '*:text-primary-foreground absolute -top-4 left-1/2 z-10 inline-flex size-11 -translate-x-1/2 items-center justify-center rounded-sm bg-current',
                  centerIcon.className
                )}
              >
                <span>{centerIcon.children}</span>
              </span>
            )}
          </div>
          <DialogHeader {...header} className={cn('gap-0 pt-4.25', header?.className)}>
            <DialogTitle
              {...title}
              className={cn(
                'bg-secondary flex h-17.5 items-center justify-center font-bold uppercase',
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
              'grid grid-cols-1 p-4 text-base md:grid-cols-2 md:p-6',
              footer?.className
            )}
          >
            {footer?.children ?? (
              <>
                <Button {...submit}>{submit?.children ?? 'Save changes'}</Button>
                <DialogClose {...cancel} asChild>
                  <Button variant='outline'>{cancel?.children ?? 'Cancel'}</Button>
                </DialogClose>
              </>
            )}
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function ModalDelete({ children, ...props }: ModalProps) {
  return (
    <Modal
      {...props}
      wrapper={{ ...props.wrapper, className: cn('text-destructive', props.wrapper?.className) }}
      title={{ children: 'HAPUS DATA?', ...props.title }}
      centerIcon={{ children: <Trash2 /> }}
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

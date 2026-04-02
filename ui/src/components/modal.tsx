'use client'

import { useState } from 'react'
import { DialogPortal } from '@radix-ui/react-dialog'
import { Trash2 } from 'lucide-react'
import { cn } from '~/lib/utils'
import { Spinner } from '~/components/spinner'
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
  trigger?: React.ComponentProps<typeof DialogTrigger>
  header?: React.ComponentProps<typeof DialogHeader>
  title?: React.ComponentProps<typeof DialogTitle>
  description?: React.ComponentProps<typeof DialogDescription>
  footer?: React.ComponentProps<typeof DialogFooter>
  cancel?: React.ComponentProps<typeof Button>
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
      <DialogTrigger {...trigger}>{children}</DialogTrigger>
      <DialogPortal>
        <DialogContent
          {...content}
          data-without-x={withoutX}
          className={cn(
            'group peer max-h-[calc(100vh-32px)] gap-0 border-0 p-0',
            content?.className
          )}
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
                'text-primary absolute top-0 right-0 left-0 z-10 h-4.25 rounded-tl-[inherit] rounded-tr-[inherit] bg-current',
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
                asChild
                className={cn(
                  'text-foreground flex flex-col gap-4 p-4 text-center text-base md:gap-6 md:p-6',
                  description?.className
                )}
              >
                <div>{description?.children}</div>
              </DialogDescription>
            </DialogHeader>
            <DialogFooter
              {...footer}
              className={cn(
                'grid grid-cols-1 text-base md:grid-cols-2',
                submit?.hidden || cancel?.hidden ? 'p-0' : 'p-4 pt-0 md:p-6 md:pt-0',
                footer?.className
              )}
            >
              {footer?.children ?? (
                <>
                  <Button {...submit}>{submit?.children ?? 'Save changes'}</Button>
                  <DialogClose asChild>
                    <Button {...cancel} variant='outline'>
                      {cancel?.children ?? 'Cancel'}
                    </Button>
                  </DialogClose>
                </>
              )}
            </DialogFooter>
          </div>
        </DialogContent>
        {root?.modal === false && (
          <div
            className={cn(
              'fixed inset-0 bg-black/50',
              'has-[+_[data-state="open"]]:animate-in has-[+_[data-state="open"]]:fade-in-0',
              'has-[+_[data-state="closed"]]:animate-out has-[+_[data-state="closed"]]:fade-out-0'
            )}
          />
        )}
      </DialogPortal>
    </Dialog>
  )
}

function ModalDelete({ children, submit, cancel, content, ...props }: ModalProps) {
  const [loading, setLoading] = useState(false)
  const attributeName = 'data-modal-prevented'

  const isPrevented = () => document.body.hasAttribute(attributeName)
  const contentClosedInterceptor = (
    cbName: 'onEscapeKeyDown' | 'onInteractOutside' | 'onPointerDownOutside'
  ) => {
    return <T extends Event>(e: T) => {
      if ((content && !(cbName in content)) || !isPrevented() || e.defaultPrevented) {
        return
      }

      e.preventDefault()
      content?.[cbName]?.(e as never)
    }
  }

  const submitInterceptor = async (e: React.MouseEvent<HTMLButtonElement>) => {
    const onClickCallback = submit?.onClick?.(e) as any

    // Do not submit if e.preventDefault, or no click handler, or its not a promise
    if (e.defaultPrevented || !onClickCallback || !(onClickCallback instanceof Promise)) {
      return
    }

    // Stop closing modal - state before the promise is done
    document.body.setAttribute(attributeName, '')
    setLoading(true)

    await Promise.resolve(onClickCallback)

    setLoading(false)
    document.body.removeAttribute(attributeName)
  }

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
      content={{
        ...content,
        onEscapeKeyDown: contentClosedInterceptor('onEscapeKeyDown'),
        onInteractOutside: contentClosedInterceptor('onInteractOutside'),
        onPointerDownOutside: contentClosedInterceptor('onPointerDownOutside'),
      }}
      submit={{
        ...submit,
        disabled: (submit?.disabled ?? false) || loading,
        onClick: submitInterceptor,
        children: (
          <>
            {loading && <Spinner />}
            {submit?.children ?? 'Hapus'}
          </>
        ),
      }}
      cancel={{
        ...cancel,
        onClick: (e) => {
          cancel?.onClick?.(e)

          if (!e.defaultPrevented && isPrevented()) {
            e.preventDefault()
          }
        },
      }}
    >
      {children}
    </Modal>
  )
}

function ModalCancel({ children, ...props }: ModalProps) {
  return (
    <Modal
      {...props}
      submit={{ children: 'Batalkan Perubahan', ...props.submit }}
      cancel={{ children: 'Tutup', ...props.cancel }}
      title={{ children: 'Konfirmasi Pembatalan', ...props.title }}
      trigger={{ ...props.trigger, asChild: true }}
      description={{
        children: 'Apakah Anda yakin ingin membatalkan perubahan pada form ini?',
        ...props.description,
      }}
    >
      {!props.trigger?.asChild ? (
        <Button variant='outline' type='button' {...props.trigger}>
          {children}
        </Button>
      ) : (
        children
      )}
    </Modal>
  )
}

/**
 * @internal Internal use only
 */
function ModalCancelForm(
  props: React.ComponentProps<typeof Button> & {
    onModalCancel?: (e: Event) => void
  }
) {
  const [open, onOpenChange] = useState(false)

  return (
    <ModalCancel
      root={{ open, onOpenChange }}
      submit={{
        onClick: (e) => {
          props.onClick?.(e)

          if (!e.defaultPrevented) {
            onOpenChange(false)
          }
        },
      }}
      cancel={{ onClick: props?.onModalCancel as never }}
      content={{
        onEscapeKeyDown: props?.onModalCancel,
        onPointerDownOutside: props?.onModalCancel,
      }}
    >
      {props.children}
    </ModalCancel>
  )
}

export { Modal, ModalCancel, ModalCancelForm, ModalDelete }

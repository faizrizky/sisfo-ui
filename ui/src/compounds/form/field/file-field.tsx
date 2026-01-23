'use client'

import type { BaseFieldComponentProps, FieldFileOption, FileFieldConfig } from '~/types/form'
import { useRef } from 'react'
import { default as Link } from 'next/link'
import { toast } from 'sonner'
import { Loader, X } from 'lucide-react'
import { cn } from '~/lib/utils'
import { FieldWrapper } from '~/compounds/form/shared/field-wrapper'
import { FieldFeedback } from '~/compounds/form/shared/field-feedback'
import { FieldContent } from '~/compounds/form/shared/field-content'
import { Input } from '~/components/input'
import { Icon } from '~/components/icon'
import { Button } from '~/components/button'
import { Alert, AlertTitle } from '~/components/alert'

export type FileFieldProps = BaseFieldComponentProps &
  Omit<FileFieldConfig, 'name' | 'label' | 'description' | 'hide' | 'listeners'>

export const FileField: React.FC<FileFieldProps> = ({
  field,
  label,
  description,
  isInvalid,
  isViewMode,
  required,
  onUploadFile,
  onRemoveFile,
  maxFilesSizeInMB = 10,
  inputProps,
  headline = '',
  placeholder = '',
  buttonProps,
  type = 'text',
}) => {
  const files = (field.state.value ?? []) as FieldFileOption[]
  const inputRef = useRef<HTMLInputElement | null>(null)
  const accept = (inputProps?.accept ?? '.pdf, application/pdf')
    .split(',')
    .map((acc) => acc.trim())
    .filter((acc) => acc.startsWith('.') || !acc.startsWith('application'))
    .join(', ')

  return (
    <FieldWrapper fieldName={field.name} label={label} required={required} isViewMode={isViewMode}>
      <FieldContent
        isViewMode={isViewMode}
        value={files.map((file, index) => (
          <Link
            key={index}
            href={file.url}
            target='_blank'
            className='text-primary w-fit underline hover:opacity-60'
          >
            {file.path}
          </Link>
        ))}
        name={field.name}
        className='flex flex-col'
      >
        <div className='relative flex min-h-50 items-center justify-center p-5'>
          <div className='mx-auto text-center'>
            <Icon type='Ikon Upload' size={24} className='mx-auto mb-4' />
            <p>{headline || 'Pilih Dokumen atau Tarik dan Simpan Disini'}</p>
            <p className='text-sm opacity-40'>
              {placeholder || `Maks ${maxFilesSizeInMB}MB dengan format ${accept}`}
            </p>
            <Button
              variant={buttonProps?.variant ?? 'outline'}
              type='button'
              className={cn(
                'border-muted-foreground/50 mt-4 font-normal shadow',
                buttonProps?.className
              )}
              {...buttonProps}
              onClick={(e) => {
                buttonProps?.onClick?.(e)

                if (!e.defaultPrevented) {
                  inputRef.current?.click()
                }
              }}
            >
              {buttonProps?.children ?? 'Unggah'}
            </Button>
          </div>
          <Input
            {...inputProps}
            className={cn(
              'border-muted-foreground/50 absolute top-0 left-0 h-full border-dashed text-transparent file:hidden focus-visible:border-solid',
              inputProps?.className
            )}
            type={type}
            id={field.name}
            name={field.name}
            onChange={async (e) => {
              if (e.target.files) {
                try {
                  const uploadedFiles: typeof files = []
                  const invalidFiles: string[] = []

                  for (const file of e.target.files) {
                    if (file.size > maxFilesSizeInMB * 1_000_000) {
                      invalidFiles.push(file.name)
                    } else {
                      uploadedFiles.push({ url: '', path: file.name })
                    }
                  }

                  if (invalidFiles.length) {
                    e.target.value = ''

                    if (!uploadedFiles.length) {
                      toast.error(`File exceeded size limit: ${maxFilesSizeInMB}MB`)
                    } else {
                      toast.warning(`${invalidFiles.length} files exceed size limit.`)
                    }
                  }

                  // Include previous value
                  field.handleChange((prev: typeof files) => [...prev, ...uploadedFiles])

                  // This time path should be fixed string
                  const updatedFiles = [...files, ...uploadedFiles]
                  const getFilePath = await Promise.resolve(onUploadFile?.(updatedFiles))

                  field.handleChange(getFilePath ?? updatedFiles)
                } catch (error) {
                  console.log(error)
                }

                e.target.value = ''
              }
            }}
            aria-invalid={isInvalid}
          />
        </div>
        {files.map(({ url, path }, index) => (
          <Alert key={index} className={cn('bg-muted', !url && 'animate-pulse')}>
            <AlertTitle className='relative overflow-visible'>
              <Link href={url} target='_blank'>
                {path}
              </Link>
              <button
                type='button'
                className='absolute top-0 right-0'
                onClick={() => {
                  onRemoveFile?.({ url, path })
                  field.handleChange((prev: typeof files) =>
                    prev.filter((previous) => previous.path !== path)
                  )
                }}
              >
                {path ? (
                  <X className='text-muted-foreground' size={20} />
                ) : (
                  <Loader className='animate-spin opacity-40' size={20} />
                )}
              </button>
            </AlertTitle>
          </Alert>
        ))}
        <FieldFeedback isInvalid={isInvalid} errors={field.state.meta.errors}>
          {description}
        </FieldFeedback>
      </FieldContent>
    </FieldWrapper>
  )
}

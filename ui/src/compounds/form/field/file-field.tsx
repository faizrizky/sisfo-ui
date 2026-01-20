'use client'

import type { BaseFieldComponentProps, FileFieldConfig } from '~/types/form'
import { useRef, useState } from 'react'
import { Loader, X } from 'lucide-react'
import { uuid } from '@tanstack/react-form'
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
  files = [],
  // onRemoveFile,
  // onUploadFile,
  // onFilesChange,
  loading,
  headline = 'Pilih Dokumen atau Tarik dan Simpan Disini',
  placeholder = 'Maks 20MB dengan format .pdf',
  buttonProps,
  inputProps,
  type = 'text',
}) => {
  const value = (field.state.value ?? null) as { name: string } | null
  const inputRef = useRef<HTMLInputElement | null>(null)
  // const [files, setFiles] = useState(initialPaths)
  // const [uploading, setUploading] = useState<(typeof files)[number][]>([])
  // const [removing, setRemoving] = useState<(typeof files)[number][]>([])

  return (
    <FieldWrapper fieldName={field.name} label={label} required={required} isViewMode={isViewMode}>
      <FieldContent isViewMode={isViewMode} value={value?.name} name={field.name}>
        <div className='relative flex min-h-50 items-center justify-center p-5'>
          {/* {loading ? (
            <div className='flex flex-col items-center justify-center opacity-40'>
              <Loader className='animate-spin' size={24} />
              <p className='mt-2 text-xs'>Uploading..</p>
            </div>
          ) : (
          )} */}
          <div className='mx-auto text-center'>
            <Icon type='Ikon Upload' size={24} className='mx-auto mb-4' />
            <p>{headline}</p>
            <p className='text-sm opacity-40'>{placeholder}</p>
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
            // ref={inputRef}
            {...inputProps}
            className={cn(
              'border-muted-foreground/50 absolute top-0 left-0 h-full border-dashed text-transparent file:hidden focus-visible:border-solid',
              inputProps?.className
            )}
            type={type}
            // disabled={files.length > 0}
            id={field.name}
            name={field.name}
            onChange={(e) => {
              field.handleChange(e.target.value)
              inputProps?.onChange?.(e)
              // if (e.target.files) {
              //   try {
              //     const uploadedFiles: typeof files = []

              //     for (const file of e.target.files) {
              //       uploadedFiles.push({ id: uuid(), name: file.name, path: null })
              //     }

              //     setUploading(uploadedFiles)
              //     setFiles([...files, ...uploadedFiles])

              //     // field.handleChange(e.target.value)
              //     // await Promise.resolve(inputProps?.onChange?.(e))
              //     const syncPathBetweenServerAndClient = await Promise.resolve(
              //       onUploadFile?.(uploadedFiles)
              //     )

              //     setFiles([...files, ...(syncPathBetweenServerAndClient ?? uploadedFiles)])
              //   } catch (error) {
              //     console.log(error)
              //   } finally {
              //     setUploading([])
              //   }
              // }

              // e.target.value = ''
            }}
            aria-invalid={isInvalid}
          />
        </div>
        {files.map(({ id, name, path }) => (
          <div key={id}>
            <Alert className={cn('bg-muted', !path && 'animate-pulse')}>
              <AlertTitle className='relative overflow-visible'>
                {name}
                <button
                  type='button'
                  className='absolute top-0 right-0'
                  disabled={files.some((removedFile) => removedFile.id === id)}
                  // onClick={async () => {
                  //   try {
                  //     setRemoving((prev) => [...prev, { id, name }])

                  //     await Promise.resolve(onRemoveFile?.({ id, name }))
                  //     setFiles((files) => files.filter((file) => file.id !== id))
                  //   } catch (error) {
                  //     console.log(error)
                  //   } finally {
                  //     setRemoving([])
                  //   }
                  // }}
                >
                  {path ? (
                    <X className='text-muted-foreground' size={20} />
                  ) : (
                    <Loader className='animate-spin opacity-40' size={20} />
                  )}
                </button>
              </AlertTitle>
            </Alert>
          </div>
        ))}
        <FieldFeedback isInvalid={isInvalid} errors={field.state.meta.errors}>
          {description}
        </FieldFeedback>
      </FieldContent>
    </FieldWrapper>
  )
}

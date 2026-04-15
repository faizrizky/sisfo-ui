'use client'

import type { BaseFieldComponentProps, FieldFileOption, VideoFieldConfig } from '~/types/form'
import { useRef } from 'react'
import { default as Link } from 'next/link'
import { toast } from 'sonner'
import { Loader, X } from 'lucide-react'
import { cn, createResponseError } from '~/lib/utils'
import { FieldWrapper } from '~/compounds/form/shared/field-wrapper'
import { FieldFeedback } from '~/compounds/form/shared/field-feedback'
import { FieldContent } from '~/compounds/form/shared/field-content'
import { Input } from '~/components/input'
import { Icon } from '~/components/icon'
import { Button } from '~/components/button'
import { Alert, AlertTitle } from '~/components/alert'

export type VideoFieldProps = BaseFieldComponentProps &
  Omit<VideoFieldConfig, 'name' | 'label' | 'description' | 'hide' | 'listeners'>

export const VideoField: React.FC<VideoFieldProps> = ({
  field,
  label,
  description,
  isInvalid,
  isViewMode,
  required,
  onUploadFile,
  onRemoveFile,
  maxFilesSizeInMB = 50,
  inputProps,
  headline = '',
  placeholder = '',
  buttonProps,
}) => {
  const files = (field.state.value ?? []) as FieldFileOption[]
  const inputRef = useRef<HTMLInputElement | null>(null)

  return (
    <>
      <FieldWrapper
        fieldName={field.name}
        label={label}
        required={required}
        isViewMode={isViewMode}
      >
        <FieldContent
          isViewMode={isViewMode}
          value={
            <div className='grid grid-cols-1 gap-3 md:grid-cols-2'>
              {files.map((file, index) => {
                return (
                  <video
                    key={index}
                    src={file.url}
                    controls
                    className='w-full max-w-xs rounded-md'
                  />
                )
              })}
            </div>
          }
          name={field.name}
          className='flex flex-col gap-3'
        >
          {/* Upload Area */}
          <div className='relative flex min-h-50 items-center justify-center p-5'>
            <div className='mx-auto text-center'>
              <Icon type='Ikon Upload' size={24} className='mx-auto mb-4' />
              <p>{headline || 'Pilih Video atau Tarik dan Simpan Disini'}</p>
              <p className='text-sm opacity-40'>
                {placeholder || `Maks ${maxFilesSizeInMB}MB (MP4, WebM, dll)`}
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
                {buttonProps?.children ?? 'Unggah Video'}
              </Button>
            </div>

            <Input
              {...inputProps}
              ref={inputRef}
              type='file'
              accept='video/*'
              multiple
              className={cn(
                'absolute top-0 left-0 h-full cursor-pointer border-dashed text-transparent file:hidden',
                inputProps?.className
              )}
              id={field.name}
              name={field.name}
              aria-invalid={isInvalid}
              onChange={async (e) => {
                if (e.target.files) {
                  try {
                    const uploadedFiles: typeof files = []
                    const invalidFiles: string[] = []
                    const invalidTypes: string[] = []

                    for (const file of e.target.files) {
                      if (file.size > maxFilesSizeInMB * 1_000_000) {
                        invalidFiles.push(file.name)
                      } else if (!file.type.startsWith('video/')) {
                        invalidTypes.push(file.name)
                      } else {
                        uploadedFiles.push({
                          file,
                          url: URL.createObjectURL(file), // preview langsung
                          path: file.name,
                        })
                      }
                    }

                    if (invalidFiles.length) {
                      e.target.value = ''

                      toast.warning(`${invalidFiles.length} file melebihi ${maxFilesSizeInMB}MB`)
                    }

                    if (invalidTypes.length) {
                      e.target.value = ''

                      toast.error(`${invalidTypes.length} file bukan video`)
                    }

                    field.handleChange((prev: typeof files) => [...prev, ...uploadedFiles])

                    const updatedFiles = [...files, ...uploadedFiles]
                    const result = await Promise.resolve(onUploadFile?.(updatedFiles))

                    field.handleChange(result ?? updatedFiles)
                  } catch (error) {
                    console.warn('"onUploadFile" throw:', error)

                    field.handleChange(files)
                    toast.error(createResponseError(error).error?.message)
                  }

                  e.target.value = ''
                }
              }}
            />
          </div>

          {/* Video List */}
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
                  {url ? (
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
    </>
  )
}

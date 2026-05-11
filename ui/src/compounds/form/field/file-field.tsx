'use client'

import type { BaseFieldComponentProps, FileFieldConfig } from '~/types/form'
import { default as Link } from 'next/link'
import { Loader, X } from 'lucide-react'
import { cn } from '~/lib/utils'
import { FieldWrapper } from '~/compounds/form/shared/field-wrapper'
import { FieldPreview } from '~/compounds/form/shared/field-preview'
import { FieldFeedback } from '~/compounds/form/shared/field-feedback'
import { FieldContent } from '~/compounds/form/shared/field-content'
import { useFormFileHandle } from '~/compounds/form/partials/hooks'
import { Input } from '~/components/input'
import { Icon } from '~/components/icon'
import { Button } from '~/components/button'
import { Alert, AlertTitle } from '~/components/alert'

export type FileFieldProps = BaseFieldComponentProps &
  Omit<FileFieldConfig, 'name' | 'label' | 'description' | 'hide' | 'listeners'>

export const FileField: React.FC<FileFieldProps> = (props) => {
  // You won't pollute component with scary function logic
  const {
    accept,
    maxLength,
    files,
    field,
    label,
    description,
    isInvalid,
    isViewMode,
    required,
    maxFilesSizeInMB,
    inputProps,
    headline,
    placeholder,
    buttonProps,
    withFilesPreview,
    renderPreviewToolbar,
    renderPreviewVideo,
    isUploading,
    handleChange,
    handleRemove,
  } = useFormFileHandle(props)

  return (
    <FieldWrapper fieldName={field.name} label={label} required={required} isViewMode={isViewMode}>
      <FieldContent
        isViewMode={isViewMode}
        name={field.name}
        value={
          <FieldPreview
            hide={!withFilesPreview}
            files={files}
            renderPreviewToolbar={renderPreviewToolbar}
            renderPreviewVideo={renderPreviewVideo}
          />
        }
      >
        <div className='relative flex min-h-50 items-center justify-center p-5'>
          <div className='mx-auto text-center'>
            <Icon type='Ikon Upload' size={24} className='mx-auto mb-4' />
            <p>{headline || 'Pilih Dokumen atau Tarik dan Simpan Disini'}</p>
            <p className='text-sm opacity-40'>
              {placeholder ||
                `Maksimal ${maxLength} file${maxLength > 1 ? ' secara bersamaan' : ''} dan ukuran hingga ${maxFilesSizeInMB} MB${accept ? ' dengan format ' + accept : ''}`}
            </p>
            <Button
              {...buttonProps}
              variant={buttonProps?.variant ?? 'outline'}
              className={cn(
                'border-muted-foreground/50 mt-4 font-normal shadow',
                buttonProps?.className
              )}
              type='button'
              tabIndex={-1}
            >
              {buttonProps?.children ?? 'Unggah'}
            </Button>
          </div>
          <Input
            {...inputProps}
            type='file'
            multiple={inputProps?.multiple ?? (maxLength === 1 ? false : void 0)}
            accept={accept}
            className={cn(
              'border-muted-foreground/50 absolute top-0 left-0 h-full cursor-pointer border-dashed text-transparent file:hidden focus-visible:border-solid',
              inputProps?.className
            )}
            id={field.name}
            name={field.name}
            aria-invalid={isInvalid}
            onChange={handleChange}
          />
        </div>
        {files.map(({ id, type, url, name }) => (
          <Alert key={id} className={cn('bg-muted', !url && 'animate-pulse')}>
            <AlertTitle
              className='relative line-clamp-none overflow-hidden pr-9 text-ellipsis whitespace-nowrap'
              dir='rtl'
            >
              <Link href={url} target='_blank'>
                {name}
              </Link>
              <button
                type='button'
                className='absolute top-0 right-0'
                onClick={() => handleRemove({ id, type, url, name })}
              >
                {isUploading(id) ? (
                  <Loader className='animate-spin opacity-40' size={20} />
                ) : (
                  <X className='text-muted-foreground' size={20} />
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

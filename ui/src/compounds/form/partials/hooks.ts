import type { FieldFileOption, FormFieldProps } from '~/types/form'
import type { FileFieldProps } from '~/compounds/form/field/file-field'
import type { AnyFormApi } from '@tanstack/react-form'
import { useMemo, useRef } from 'react'
import { fileTypeFromBlob } from 'file-type'
import { createResponseError, getMediaType, isMimeAccepted } from '~/lib/utils'
import { useFirstRender } from '~/hooks'
import { toast } from '~/components/sonner'

export const useFormMode = <F>(props: Pick<FormFieldProps<F>, 'onSubmit' | 'form'>) => {
  return useMemo(() => {
    const form = props.form as AnyFormApi
    const isViewMode = !props.onSubmit || !form.options?.validators
    return {
      isViewMode,
      isEditMode: !isViewMode,
    }
  }, [props.onSubmit, props.form])
}

export const useFormFileVerify = (config: {
  files: FieldFileOption[]
  enable: boolean
  mediaTypeFetchMethod?: 'GET' | 'HEAD'
  callback: (files: FieldFileOption[]) => void
}) => {
  const { files, enable, mediaTypeFetchMethod, callback } = config
  const isBlob = (url: string) => url.startsWith('blob:')

  useFirstRender(() => {
    async function validateFilesFromHead() {
      const filesWithType = await Promise.all(
        files.map(async (file) => {
          // Skip blob
          if (isBlob(file.url)) {
            return file
          }

          const mediaType = await getMediaType(file.url, mediaTypeFetchMethod)
          const notSupported = mediaType === 'error'

          return notSupported ? null : { ...file, type: mediaType }
        })
      )

      callback(filesWithType.filter(Boolean))
    }

    if (enable) validateFilesFromHead()
  })

  return { isBlob }
}

export const useFormFileHandle = (props: FileFieldProps) => {
  const {
    onUploadFile,
    onRemoveFile,
    field,
    isViewMode,
    maxFilesSizeInMB = 10,
    maxFiles = 20,
    inputProps,
    headline = '',
    placeholder = '',
    withFilesPreview = false,
    mediaTypeFetchMethod,
    ...rest
  } = props
  const files = (field.state.value ?? []) as FieldFileOption[]
  const maxLength = !inputProps?.multiple ? 1 : Math.max(-1, maxFiles)
  const accept = inputProps?.accept ?? '.pdf, application/pdf'
  const filesRef = useRef(files)

  const isUploading = (id: string) => !filesRef.current.some((file) => file.id === id)
  const { isBlob } = useFormFileVerify({
    files,
    enable: withFilesPreview && isViewMode,
    mediaTypeFetchMethod,
    callback: (verified) => field.handleChange(verified),
  })

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    inputProps?.onChange?.(e)

    if (e.target.files && !e.defaultPrevented) {
      const invalidMap = new Map<'limit' | 'types', number>()
      const uploadedFiles = Array.from(e.target.files)
      const validatedFiles = await Promise.all(
        uploadedFiles.map(async (file) => {
          const fileTypeResult = await fileTypeFromBlob(file)
          const getInvalidMap = {
            limit: invalidMap.get('limit') ?? 0,
            types: invalidMap.get('types') ?? 0,
          }

          if (!fileTypeResult) {
            invalidMap.set('types', getInvalidMap.types + 1)
            return { file, valid: false }
          }

          const isLimitExceed = file.size > maxFilesSizeInMB * 1_000_000
          const mimeAccepted = isMimeAccepted(fileTypeResult, accept)

          // Size exceed
          if (isLimitExceed) invalidMap.set('limit', getInvalidMap.limit + 1)

          // Incompatible mime type
          if (!mimeAccepted) invalidMap.set('types', getInvalidMap.types + 1)

          return { file, valid: !isLimitExceed && mimeAccepted }
        })
      )

      const validFiles = validatedFiles.filter(({ valid }) => !!valid).map(({ file }) => file)
      const updatedFiles = validFiles.slice(0, maxFiles).map((file) => ({
        url: URL.createObjectURL(file),
        type: file.type,
        name: file.name,
        id: crypto.randomUUID(),
      }))

      // Include previous value
      field.handleChange((prev: FieldFileOption[]) => [...prev, ...updatedFiles])

      // Show max files length
      if (validFiles.slice(maxLength).length) {
        toast.info(
          `${validFiles.slice(maxLength).length} file dilewati. Maksimal ${maxLength} file`
        )
      }

      // Show rejected files before a callback
      Array.from(invalidMap).forEach(([types, len]) => {
        const messageHead =
          uploadedFiles.length > 1 && updatedFiles.length ? `${len} file dilewati. ` : ''

        // prettier-ignore
        switch (types) {
          case 'limit': toast.error(`${messageHead}Ukuran melebihi ${maxFilesSizeInMB}MB`); break
          case 'types': toast.error(`${messageHead}Format tidak sesuai ${accept}`); break
        }
      })

      try {
        const filesFromCallback = await Promise.resolve(onUploadFile?.([...files, ...updatedFiles]))
        const updatedFilesCallback = (filesFromCallback as typeof updatedFiles) ?? updatedFiles

        filesRef.current = updatedFilesCallback
        field.handleChange(updatedFilesCallback)
      } catch (e) {
        toast.error(`Error during "handleChange": ` + createResponseError(e).error?.message)
      }

      // Cleanup
      e.target.value = ''
      invalidMap.clear()
    }
  }

  async function handleRemove({ id, type, url, name }: FieldFileOption) {
    try {
      await Promise.resolve(onRemoveFile?.({ id, type, url, name }))

      field.handleChange((prev: FieldFileOption[]) =>
        prev
          .map((previous) => {
            // Clean up memory
            if (isBlob(previous.url) && previous.url === url) {
              URL.revokeObjectURL(url)
            }
            return previous
          })
          .filter((previous) => previous.id !== id)
      )
    } catch (e) {
      toast.error(`Error during "handleRemove": ` + createResponseError(e).error?.message)
    }
  }

  return {
    ...rest,
    headline,
    placeholder,
    field,
    isViewMode,
    maxFilesSizeInMB,
    maxFiles,
    inputProps,
    withFilesPreview,
    files,
    accept,
    maxLength,
    filesRef,
    isBlob,
    handleChange,
    handleRemove,
    isUploading,
  }
}

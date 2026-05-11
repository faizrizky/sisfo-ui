'use client'

import type { FieldFileOption, FileFieldConfig } from '~/types'
import { useEffect, useRef } from 'react'
import { default as Link } from 'next/link'
import { File, Loader } from 'lucide-react'
import { cn } from '~/lib/utils'

type CustomFileField = Pick<FileFieldConfig, 'renderPreviewVideo' | 'renderPreviewToolbar'>

export interface FieldPreviewProps extends CustomFileField {
  files: FieldFileOption[]
  hide?: boolean
}

export const FieldPreview: React.FC<FieldPreviewProps> = ({
  files,
  hide = false,
  renderPreviewToolbar,
  renderPreviewVideo,
}) => {
  if (!files.length) return '-'

  return (
    <div
      className={cn(
        hide
          ? 'flex flex-col'
          : 'grid auto-cols-(--auto-column) grid-flow-col grid-rows-1 gap-4 overflow-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
      )}
      style={
        hide
          ? void 0
          : ({
              '--auto-column': files.length > 1 ? `min(max(90%, 202.5px),374px)` : '100%',
            } as React.CSSProperties)
      }
    >
      {hide
        ? files.map((file) => (
            <Link
              key={file.id}
              href={file.url}
              target='_blank'
              className='text-primary w-fit underline hover:opacity-60'
            >
              {file.name}
            </Link>
          ))
        : files.map((file) =>
            !file.type ? (
              <div key={file.id} className='flex h-66.75 w-full items-center justify-center'>
                <Loader className='animate-spin opacity-40' />
              </div>
            ) : (
              <FieldPreviewContent
                {...file}
                key={file.id}
                type={file.type}
                renderPreviewVideo={renderPreviewVideo}
                renderPreviewToolbar={renderPreviewToolbar}
              />
            )
          )}
    </div>
  )
}

export const FieldPreviewToolbar: React.FC<FieldFileOption> = (file) => {
  return (
    <div className='bg-secondary flex w-full flex-col justify-end border-t p-2'>
      <Link
        href={file.url}
        target='_blank'
        className='w-[90%] overflow-hidden text-ellipsis whitespace-nowrap text-blue-600'
        dir='rtl'
      >
        {file.name}
      </Link>
      <span className='text-xs opacity-70'>{file.type?.split('/')[1].toUpperCase()}</span>
    </div>
  )
}

export const FieldPreviewContent: React.FC<FieldFileOption & CustomFileField> = ({
  renderPreviewVideo,
  renderPreviewToolbar,
  ...file
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const fileType = file.type ?? ''

  useEffect(() => {
    if (!imageRef.current && !videoRef.current) return

    const refTarget = imageRef.current ?? videoRef.current
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLImageElement | HTMLVideoElement

          target.src = target.getAttribute('data-src') ?? ''
          obs.unobserve(target)
        }
      })
    })

    if (refTarget) {
      observer.observe(refTarget)

      return () => observer.disconnect()
    }
  }, [])

  return (
    <div className='flex flex-col overflow-hidden rounded-md'>
      <div className='relative h-0 w-full grow bg-black pt-[56.25%] *:top-0 *:not-[svg]:absolute *:not-[svg]:left-0 *:not-[svg]:h-full *:not-[svg]:w-full *:not-[svg]:object-contain'>
        {fileType.startsWith('image') ? (
          <img ref={imageRef} data-src={file.url} />
        ) : fileType.startsWith('video') ? (
          (renderPreviewVideo?.(file.url, videoRef) ?? (
            <video ref={videoRef} data-src={file.url} controls />
          ))
        ) : (
          <div className='absolute inset-0 flex items-center justify-center'>
            <File size={72} strokeWidth={0.5} fill='currentColor' stroke='white' />
          </div>
        )}
      </div>
      {renderPreviewToolbar?.(file)}
    </div>
  )
}

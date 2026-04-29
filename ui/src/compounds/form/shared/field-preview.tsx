'use client'

import type { FieldFileOption } from '~/types'
import { useEffect, useRef } from 'react'
import { default as Link } from 'next/link'
import { File, Loader } from 'lucide-react'

export const FieldPreview: React.FC<{ hide?: boolean; files: FieldFileOption[] }> = ({
  files,
  hide = false,
}) => {
  if (!files.length) return '-'

  return (
    <div
      className='grid auto-cols-(--auto-column) grid-flow-col grid-rows-1 gap-4 overflow-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
      style={
        { '--auto-column': files.length === 1 ? '100%' : `min(90%,374px)` } as React.CSSProperties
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
              <FieldPreviewContent {...file} key={file.id} type={file.type} />
            )
          )}
    </div>
  )
}

export const FieldPreviewContent: React.FC<Required<FieldFileOption>> = (file) => {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLImageElement | HTMLVideoElement

          target.src = target.getAttribute('data-src') ?? ''
          obs.unobserve(target)
        }
      })
    })

    const refTarget = imageRef.current ?? videoRef.current

    if (refTarget) {
      observer.observe(refTarget)

      return () => observer.disconnect()
    }
  }, [])

  return (
    <div className='relative flex flex-col overflow-hidden rounded-md'>
      {file.type.startsWith('image') ? (
        <img ref={imageRef} data-src={file.url} className='aspect-video bg-black' />
      ) : file.type.startsWith('video') ? (
        <video ref={videoRef} data-src={file.url} className='aspect-video bg-black' controls />
      ) : (
        <div className='flex aspect-video w-full grow items-center justify-center bg-black p-4'>
          <File size={72} strokeWidth={0.5} fill='currentColor' stroke='white' />
        </div>
      )}
      <div className='bg-secondary flex w-full flex-col justify-end border-t p-2'>
        <Link
          href={file.url}
          target='_blank'
          className='w-[90%] overflow-hidden text-ellipsis whitespace-nowrap text-blue-600'
          dir='rtl'
        >
          {file.name}
        </Link>
        <span className='text-xs opacity-70'>{file.type.split('/')[1].toUpperCase()}</span>
      </div>
    </div>
  )
}

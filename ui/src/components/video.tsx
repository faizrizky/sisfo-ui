'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { cn } from '~/lib/utils'
import { formatDuration, toggleVideoState } from '~/lib/helpers'
import { useVideoPlayer } from '~/hooks'
import { Spinner } from '~/components/spinner'
import { Slider } from '~/components/slider'
import { Button } from '~/components/button'

const AUTO_CLOSE_IN_MS = 3_000

interface VideoProps extends React.ComponentProps<'video'> {
  useNativeControls?: boolean
}

function VideoScrubber({ video }: { video: HTMLVideoElement | null }) {
  const { isPlaying, seconds, duration } = useVideoPlayer(video)
  const [localState, setLocalState] = useState(seconds)
  const isPlayedBeforeSeeking = useRef(false)
  const isTouching = useRef(false)

  // Listen native time update from dom event, will race if you
  // manually clicking in the slider without stopping the video
  useEffect(() => {
    if (!isTouching.current) {
      setLocalState(seconds)
    }
  }, [seconds])

  return (
    <>
      <div className='grow [--muted:color-mix(in_oklab,var(--muted-foreground)_20%,transparent)]'>
        <Slider
          value={[localState]}
          onValueChange={([val]) => {
            if (!video) return

            video.pause()
            setLocalState(val)
          }}
          max={duration}
          step={0.1}
          onPointerDown={() => {
            isPlayedBeforeSeeking.current = isPlaying === true
            isTouching.current = true
          }}
          onPointerUp={() => {
            if (video) video.currentTime = localState

            if (isPlayedBeforeSeeking.current) {
              toggleVideoState(video, 'play')
            }

            isTouching.current = false
          }}
        />
      </div>
      <p className='text-sm'>
        {formatDuration(localState)} / {formatDuration(duration)}
      </p>
    </>
  )
}

function VideoButtonState({ video }: { video: HTMLVideoElement | null }) {
  const { isPlaying, duration } = useVideoPlayer(video)
  const PlayStateIcon = !isPlaying ? Play : Pause

  return (
    <div className='flex size-8 items-center justify-center'>
      {!duration ? (
        <Spinner className='size-6 opacity-50' />
      ) : (
        <Button
          size='icon'
          className='size-full'
          disabled={!duration}
          onClick={() => toggleVideoState(video)}
        >
          <PlayStateIcon className='size-4' />
        </Button>
      )}
    </div>
  )
}

function VideoControls({
  show,
  video,
  children,
  ...props
}: React.ComponentProps<'div'> & { video: HTMLVideoElement | null; show?: boolean }) {
  const [showControls, setShowControls] = useState(true)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  function open(autoClose = false) {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    setShowControls(true)

    if (autoClose) {
      timeoutRef.current = setTimeout(() => setShowControls(false), AUTO_CLOSE_IN_MS)
    }
  }

  function close(autoClose = false) {
    if (!autoClose) {
      return setShowControls(false)
    }

    timeoutRef.current = setTimeout(() => setShowControls(false), AUTO_CLOSE_IN_MS)
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }

      timeoutRef.current = null
    }
  }, [showControls])

  return !show ? (
    children
  ) : (
    <div
      {...props}
      className={cn('flex items-center justify-center', props.className)}
      onPointerMove={(e) => open(e.target instanceof HTMLVideoElement)}
      onPointerEnter={() => open()}
      onPointerLeave={() => close()}
    >
      {children}
      <div
        className='bg-secondary/30 absolute right-2 bottom-2 left-2 mt-4 flex items-center gap-3 rounded-md p-4 opacity-0 shadow-xl backdrop-blur-lg transition-opacity duration-300 data-[controls=true]:opacity-100'
        data-controls={showControls}
      >
        <VideoButtonState video={video} />
        <VideoScrubber video={video} />
      </div>
    </div>
  )
}

function VideoDefault({
  ref,
  src,
  controls = false,
  useNativeControls = false,
  ...props
}: VideoProps) {
  const [video, setVideo] = useState(typeof ref === 'function' ? null : (ref?.current ?? null))
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    if (!videoRef.current) return

    const targetRef = videoRef.current
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLVideoElement

          target.src = target.getAttribute('data-src') ?? ''
          target.removeAttribute('data-src')
          target.onloadedmetadata = () => setVideo(target)

          obs.unobserve(target)
        }
      })
    })

    observer.observe(targetRef)
    return () => observer.disconnect()
  }, [])

  return (
    <VideoControls show={!!controls && !useNativeControls} video={video}>
      <video
        {...props}
        data-src={src}
        ref={videoRef}
        controls={useNativeControls}
        className={cn('max-h-full max-w-full', props.className)}
      />
    </VideoControls>
  )
}

export { type VideoProps, VideoDefault }

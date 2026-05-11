import { useState, useEffect } from 'react'

export const useVideoPlayer = (video: HTMLVideoElement | null) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    if (!video) return

    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    const onTimeUpdate = () => setSeconds(video.currentTime)
    const onLoadedMetadata = () => setDuration(video.duration)

    // Sync initial state
    setDuration(video.duration || 0)
    setIsPlaying(!video.paused)

    video.addEventListener('playing', onPlay)
    video.addEventListener('pause', onPause)
    video.addEventListener('ended', onPause)
    video.addEventListener('timeupdate', onTimeUpdate)
    video.addEventListener('loadedmetadata', onLoadedMetadata)

    return () => {
      video.removeEventListener('playing', onPlay)
      video.removeEventListener('pause', onPause)
      video.removeEventListener('ended', onPause)
      video.removeEventListener('timeupdate', onTimeUpdate)
      video.removeEventListener('loadedmetadata', onLoadedMetadata)
    }
  }, [video])

  return { isPlaying, duration, seconds }
}

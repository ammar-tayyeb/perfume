'use client'

import { useEffect, useRef } from 'react'

type HeroVideoProps = {
  src: string
  poster?: string
  className?: string
}

export default function HeroVideo({ src, poster, className }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleEnded = () => {
      video.pause()
      if (Number.isFinite(video.duration)) {
        video.currentTime = video.duration
      }
    }

    video.addEventListener('ended', handleEnded)

    return () => {
      video.removeEventListener('ended', handleEnded)
    }
  }, [])

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      autoPlay
      playsInline
      controls={false}
      className={className}
      poster={poster}
    />
  )
}

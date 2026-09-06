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

    const tryPlay = () => {
      void video.play().catch(() => {
        // Autoplay can still be blocked on some browsers; the poster remains visible.
      })
    }

    const handleEnded = () => {
      video.pause()
      if (Number.isFinite(video.duration)) {
        video.currentTime = video.duration
      }
    }

    video.addEventListener('canplay', tryPlay)
    video.addEventListener('ended', handleEnded)
    tryPlay()

    return () => {
      video.removeEventListener('canplay', tryPlay)
      video.removeEventListener('ended', handleEnded)
    }
  }, [])

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      autoPlay
      loop={false}
      playsInline
      preload="none"
      controls={false}
      className={className}
      poster={poster}
    />
  )
}

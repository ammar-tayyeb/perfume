'use client'
import type { Media } from '@/payload-types'
import { useMediaQuery } from '@/hooks/use-media-query'
import { useEffect, useRef } from 'react'
import Image from 'next/image'

type HeroVideoProps = {
  content?: {
    mainVideo?: Media | number | null
    HeroPreloadImage?: Media | number | null
  } | null
  className?: string
}

export default function HeroVideo({ content, className }: HeroVideoProps) {
  const isMobile = useMediaQuery('(max-width: 768px)')

  const videoMedia: Media | null = content?.mainVideo as Media | null
  const posterImage: Media | null = content?.HeroPreloadImage as Media | null

  const isVideo = videoMedia?.mimeType?.startsWith('video/')
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const videoEl = videoRef.current
    if (!videoEl) return

    const tryPlay = () => {
      void videoEl.play().catch(() => {})
    }

    const handleEnded = () => {
      videoEl.pause()
      if (Number.isFinite(videoEl.duration)) {
        videoEl.currentTime = videoEl.duration
      }
    }

    videoEl.addEventListener('canplay', tryPlay)
    videoEl.addEventListener('ended', handleEnded)
    tryPlay()

    return () => {
      videoEl.removeEventListener('canplay', tryPlay)
      videoEl.removeEventListener('ended', handleEnded)
    }
  }, [])

  // ✅ الإضافة الوحيدة — null = SSR أو أول render = اعرض الصورة
  if (isMobile === null) {
    return (
      <Image
        src={posterImage?.url ?? ''}
        alt="Hero Image"
        className={className}
        fill
        priority
        sizes="100vw"
        objectFit="cover"
        style={{ objectFit: 'cover' }}
      />
    )
  }

  return (
    <div>
      {isVideo && !isMobile ? (
        <video
          ref={videoRef}
          src={videoMedia?.url ?? ''}
          muted
          autoPlay
          loop={false}
          playsInline
          preload="none"
          controls={false}
          className={className}
          poster={posterImage?.url ?? undefined}
        />
      ) : (
        <Image
          src={posterImage?.url ?? ''}
          alt="Hero Image"
          className={className}
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover' }}
        />
      )}
    </div>
  )
}

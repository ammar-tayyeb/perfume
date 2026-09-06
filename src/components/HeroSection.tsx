export const dynamic = 'force-dynamic'
import { Button } from '@/components/ui/button'
import HeroVideo from '@/components/HeroVideo'
import type { Media } from '@/payload-types'
import { getT } from 'next-i18next/server'
import config from '@payload-config'
import { getPayload } from 'payload'
import Image from 'next/image'

const HeroSection = async () => {
  // ✅ داخل الـ component — يشتغل وقت الـ request فقط
  const payload = await getPayload({ config })
  const content = (await payload
    .findGlobal({
      slug: 'home-page',
      locale: 'en',
      fallbackLocale: false,
      depth: 1,
    })
    .catch(() => null)) as {
    slogan: string
    subtitle?: string | null
    mainVideo?: Media | null
    HeroPreloadImage?: Media | null
  } | null // ✅ لا تكسر لو الجدول فارغ

  const { t } = await getT('common')

  // ✅ لو الـ DB فارغة، ارجع null بدون ما تكسر
  if (!content) return null

  const video: Media | null = content?.mainVideo as Media | null
  const posterImage: Media | null = content?.HeroPreloadImage as Media | null
  const isVideo = video?.mimeType?.startsWith('video/')

  return (
    <div className="relative z-0 m-0 flex h-[75vh] lg:h-[calc(100vh-80px)] w-full flex-col items-stretch justify-end gap-8 overflow-hidden rounded-xl px-4 py-18 xl:snap-start">
      {video?.url && isVideo ? (
        <HeroVideo
          src={video.url}
          poster={posterImage?.url ?? undefined}
          className="pointer-events-none absolute inset-0 h-full w-full rounded-xl object-cover object-center"
        />
      ) : posterImage?.url ? (
        <Image
          src={posterImage.url}
          alt={posterImage.alt ?? ''}
          fill
          priority
          className="pointer-events-none rounded-xl object-cover object-center"
        />
      ) : null}
      <h2 className="absolute bottom-1/3 text-2xl font-semibold text-foreground text-center w-full md:text-4xl lg:text-6xl">
        {content.slogan}
      </h2>
      <p className="absolute bottom-1/5 text-[1.2em] text-center text-secondary-foreground left-1/2 transform -translate-x-1/2 w-70 sm:w-120 md:w-140 md:text-lg lg:w-160 lg:text-xl">
        {content.subtitle}
      </p>
      <Button className="bg-primary h-10 absolute bottom-1/10 text-primary-foreground delay-150 duration-300 ease-in-out hover:bg-primary/90 hover:w-45 w-40 mx-auto left-0 right-0">
        {t('shop-now')}
      </Button>
    </div>
  )
}

export default HeroSection

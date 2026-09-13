export const dynamic = 'force-dynamic'
import HeroVideo from '@/components/HeroVideo'
import type { Media } from '@/payload-types'

import config from '@payload-config'
import { getPayload } from 'payload'
import ShopnowButton from './ShopnowButton'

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

  // ✅ لو الـ DB فارغة، ارجع null بدون ما تكسر
  if (!content) return null

  return (
    <div className="relative z-0 m-0 flex h-[75vh] lg:h-[calc(100vh-80px)] w-full flex-col items-stretch justify-end gap-12 overflow-hidden rounded-xl px-4 py-18 lg:snap-start">
      <HeroVideo
        content={content}
        className="absolute top-0 left-0 z-0 h-full w-full object-cover"
      />

      <h2 className="absolute bottom-1/3 text-2xl font-semibold text-foreground text-center w-full md:text-4xl lg:text-6xl mb-2">
        {content.slogan}
      </h2>
      <p className="absolute bottom-1/5 text-[1.2em] text-center text-secondary-foreground left-1/2 transform -translate-x-1/2 w-70 sm:w-120 md:w-140 md:text-lg lg:w-160 lg:text-xl">
        {content.subtitle}
      </p>
      <ShopnowButton />
    </div>
  )
}

export default HeroSection

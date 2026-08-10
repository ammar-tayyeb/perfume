import { Button } from '@/components/ui/button';
import type { Media } from '@/payload-types';
// Translations
import { getT } from 'next-i18next/server';
import config from '@payload-config';
import { getPayload } from 'payload';
import Image from 'next/image';

import ButtonTest from './ButtonTest';


const payload = await getPayload({ config })
const content = await payload.findGlobal({
  slug: 'home-page',
  locale: 'en',
  fallbackLocale: false,
  depth: 1, // ← مهم جداً: يجلب الصورة كـ object وليس ID فقط
})

const HeroSection = async () => {
  const { t } = await getT('common')
  const image: Media | null = (await content?.mainImage) as Media | null
  return (
    <div className="relative z-0 m-0 flex h-[calc(100vh-90px)] w-full flex-col items-stretch justify-end gap-8 overflow-hidden rounded-xl px-4 py-18 lg:h-screen">
      {image?.url && (
        <Image
          src={image.url}
          alt={image.alt ?? ''}
          fill
          priority
          className="pointer-events-none rounded-2xl object-cover object-center blur-[1px]"
        />
      )}
      <h2 className="absolute bottom-1/3 text-2xl font-semibold text-foreground text-center w-full  md:text-4xl lg:text-6xl ">
        {content.slogan}
      </h2>
      <p className="absolute bottom-1/5  text-[1.2em]  text-center text-secondary-foreground left-1/2 transform -translate-x-1/2 w-70 sm:w-120 md:w-140  md:text-lg lg:w-160 lg:text-xl ">
        {content.subtitle}
      </p>
      <Button
        className={
          'bg-primary h-10 absolute bottom-1/10 text-primary-foreground delay-150 duration-300 ease-in-out hover:bg-primary/90 hover:w-45 w-40 mx-auto left-0 right-0 '
        }
      >
        {t('shop-now')}
      </Button>

      
    </div>
  )
}

export default HeroSection

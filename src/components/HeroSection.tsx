import { getPayload } from 'payload'
import config from '@payload-config'

import { Button } from '@/components/ui/button'

// Translations 
import { getT } from 'next-i18next/server'


const payload = await getPayload({ config })
const content = await payload.findGlobal({
  slug: 'home-page',
  locale: 'en',
fallbackLocale: false,
})
const HeroSection = async () => {
  const { t } = await getT('common')
  return (
    <div
      className="w-full h-[calc(100vh-90px)] p-4 m-0 flex flex-col items-stretch justify-center gap-16 rounded-xl "
      style={{
        backgroundImage: `url(${content?.mainImage?.url})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <>
        <h2 className='text-center text-4xl font-bold capitalize text-foreground '>
          {content?.slogan}
        </h2>

        <p className='text-secondary-foreground text-center tracking-tight '>
          {content.subtitle}
        </p>
      </>

      <div className='flex justify-center items-center gap-4'>
          <Button className={"w-40 max-w-150 h-12 bg-primary text-primary-foreground rounded-xl hover:w-45" }>
             {t("mainButton")}
          </Button>
          
      </div>
    </div>
  )
}

export default HeroSection

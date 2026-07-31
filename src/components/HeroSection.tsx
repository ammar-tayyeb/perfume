import React from 'react'

import { getPayload } from 'payload'
import config from '@payload-config'

import Image from 'next/image'
import { Button } from '@/components/ui/button'

const payload = await getPayload({ config })

const content = await payload.findGlobal({
  slug: 'home-page',
  locale: 'en',
fallbackLocale: false,
})
const HeroSection = () => {
  console.log(content)

  return (
    <div
      className="w-full h-[calc(100vh-60px)] p-4 m-0 flex flex-col items-stretch justify-center gap-8"
      style={{
        backgroundImage: `url(${content?.mainImage?.url})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <span className='block text-foreground uppercase text-center tracking-[3px]'>
        {content?.subtitle}
      </span>

      <>
        <h2 className='text-center text-2xl font-bold capitalize text-foreground '>
          {content?.slogan}
        </h2>
      </>

      <div className='flex justify-center items-center gap-4'>
          <Button className={"w-full max-w-150 h-12 bg-primary text-primary-foreground" }>
             Discover More
          </Button>
          
      </div>



    </div>
  )
}

export default HeroSection

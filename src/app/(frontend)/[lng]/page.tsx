import { getT } from 'next-i18next/server'

import HeroSection from '@/components/HeroSection'

import { headers as getHeaders } from 'next/headers.js'
import { getPayload } from 'payload'
import { fileURLToPath } from 'url'
import config from '@/payload.config'

import Image from 'next/image'
import '@/app/(frontend)/styles.css'

export default async function Home() {
  const headers = await getHeaders()
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })
  const { user } = await payload.auth({ headers })

  const fileURL = `vscode://file/${fileURLToPath(import.meta.url)}`
  const { t } = await getT('home')
  return (
    <div className="text-foreground bg-background  ">
      <HeroSection />
    </div>
  )
}

export async function generateMetadata() {
  const { t } = await getT('home')
  return { title: t('meta_title') }
}

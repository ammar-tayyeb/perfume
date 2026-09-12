export const dynamic = 'force-dynamic'
import {
  initServerI18next,
  getT,
  getResources,
  generateI18nStaticParams,
} from 'next-i18next/server'
import { I18nProvider } from 'next-i18next/client'
import Header from '@/components/Header'
import type { Metadata } from 'next'
import React from 'react'
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/next"
import i18nConfig from '../../../../i18n.config'

export const metadata: Metadata = {
  description: 'A blank template using Payload in a Next.js app.',
  title: 'Payload Blank Template',
}

initServerI18next(i18nConfig)

export async function generateStaticParams() {
  return generateI18nStaticParams()
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lng: string }>
}) {
  const { lng } = await params
  const { i18n } = await getT()
  const resources = getResources(i18n)

  return (
    <html lang={lng} dir={lng == 'ar' ? 'rtl' : 'ltr'}>
      <Analytics />
      <SpeedInsights />
      <body>
        <I18nProvider language={lng} resources={resources}>
          <main className="flex h-full flex-col overflow-y-scroll bg-background scrollbar-gutter-stable">
            <Header />
            {children}
          </main>
        </I18nProvider>
      </body>
    </html>
  )
}

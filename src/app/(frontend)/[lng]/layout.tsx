import { initServerI18next, getT, getResources, generateI18nStaticParams, } from 'next-i18next/server';
import { I18nProvider } from 'next-i18next/client';
import Header from '@/components/Header';
import React from 'react';

import i18nConfig from '../../../../i18n.config';


export const metadata = {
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
    <html lang={lng} dir={lng=='ar'?"rtl":"ltr"} >
      <body>
        <I18nProvider language={lng} resources={resources}>
          <Header />
          {children}
        </I18nProvider>
      </body>
    </html>
  )
}

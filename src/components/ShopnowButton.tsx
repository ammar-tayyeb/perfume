'use client'
import { useT } from 'next-i18next/client'


import { Button } from './ui/button';
import { redirect } from 'next/dist/client/components/navigation';



const ShopnowButton = () => {
      const { t } =  useT('common')
  return (
     <Button className="bg-primary h-10 absolute bottom-1/10 text-primary-foreground delay-150 duration-300 ease-in-out hover:bg-primary/90 hover:w-45 w-40 mx-auto left-0 right-0"
     onClick={() => { redirect('/Products') }}
 >
        {t('shop-now')}
      </Button>
  )
}

export default ShopnowButton

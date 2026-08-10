import '@/app/(frontend)/styles.css';

import { Button } from '@/components/ui/button';
import { getT } from 'next-i18next/server';


const page = async () => {
  const { t } = await getT('products')
    // define the buttons with their respective labels
  const Buttons = [
    {
      name: 'all',
      label: t('all'),
    },
    {
      name: 'wood',
      label: t('wood'),
    },
    {
      name: 'floral',
      label: t('floral'),
    },
    {
      name: 'fresh',
      label: t('fresh'),
    },
    {
      name: 'fruity',
      label: t('fruity'),
    },
  ]

  return (
    <div className="">
      <div className="flex  gap-4 p-4 overflow-x-scroll overflow-y-hidden scrollbar-hide">
        {Buttons.map((button) => (
          <Button
            key={button.name}
            className="bg-[#f1edec] h-10 text-foreground transition delay-150 duration-300 ease-in-out  w-18 mx-auto left-0 right-0 reounded-xl hover:bg-[#ddd9d8] "
          >
            {button.label}
          </Button>
        ))}
      </div>
    </div>
  )
}

export default page

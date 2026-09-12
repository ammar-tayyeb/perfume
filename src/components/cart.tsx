'use client'
import { useParams } from 'next/navigation'
import { Handbag, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import {useMediaQuery} from '@/hooks/use-media-query'

const Cart = () => {
  const { lng } = useParams()
  const isRtl = lng === 'ar'
  const isMobile = useMediaQuery('(max-width: 768px)')

  return (
    <Drawer direction={isMobile ? 'bottom' : isRtl ? 'left' : 'right'}>
      <DrawerTrigger asChild>
        <Button variant="outline" name="cart" aria-label='open cart'>
          <Handbag className="h-4 w-4 text-foreground" />
        </Button>
      </DrawerTrigger>
      <DrawerContent className=" h-screen sm:h-auto m-4 rounded-2xl after:h-0 after:w-0">
        <DrawerHeader>
          <DrawerTitle className='text-start'>
            Cart <span>(0)</span>
          </DrawerTitle>
        </DrawerHeader>

        <DrawerFooter  >
          <Button>Checkout</Button>
          <DrawerClose asChild>
            <Button variant="outline" className="text-foreground hover:bg-accent" >Continue Shopping</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

export default Cart

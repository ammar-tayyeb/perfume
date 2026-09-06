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

const Cart = () => {
  const { lng } = useParams()
  const isRtl = lng === 'ar'

  return (
    <Drawer direction={isRtl ? 'left' : 'right'} >
      <DrawerTrigger asChild>
        <Button variant="outline" name="cart" aria-label='open cart'>
          <Handbag className="h-4 w-4 text-foreground" />
        </Button>
      </DrawerTrigger>
      <DrawerContent className=" ">
        <DrawerHeader>
          <DrawerTitle>
            Cart <span>(0)</span>
          </DrawerTitle>
        </DrawerHeader>

        <DrawerFooter>
          <Button>Checkout</Button>
          <DrawerClose>
            <Button >Continue Shopping</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

export default Cart

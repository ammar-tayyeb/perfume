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
import { useMediaQuery } from '@/hooks/use-media-query'
import { Eye, X } from 'lucide-react'

import { Button } from './ui/button'
import Carosl from './Carosl'

const ProductDetailesDialog = ({ product }: { product: any }) => {
  const isMobile = useMediaQuery('(max-width: 768px)')
  return (
    <div>
      <Drawer direction={isMobile ? 'bottom' : 'right'}>
        <DrawerTrigger asChild>
          <Button
            variant="outline"
            className="text-foreground w-full text-xs h-8 hover:bg-foreground/10 hover:text-foreground transition-all duration-300"
          >
            <Eye className="h-4 w-4 text-muted-foreground" />
          </Button>
        </DrawerTrigger>
        <DrawerContent className="bg-background h-screen sm:h-auto m-4 rounded-2xl after:h-0 after:w-0   ">
          <DrawerHeader className="flex mx-2 mb-6  ">
            <DrawerClose className="w-2.5 h-2.5 bg-none hidden md:block " asChild>
              <Button
                variant="outline"
                className="text-muted-foreground hover:bg-transparent hover:text-muted-foreground transition-all duration-300 bg-transparent border-none "
              >
                <X className="h-6 w-6 text-muted-foreground bg-transparent text-2xl " />
              </Button>
            </DrawerClose>
          </DrawerHeader>
          <div className="px-6 lg:px-12 bg-background w-full sm:w-96  h-full overflow-y-auto  sm:m-auto lg:w-full ">
            <div className="m-auto  ">
              <Carosl product={product} />
              <div className="  ">
                <DrawerTitle className="text-foreground text-lg font-semibold mt-4">
                  {product.title}
                </DrawerTitle>
                <p className="text-secondary-foreground text-sm mt-2 font-semibold">
                  Price: {product.price} IQD
                </p>
                <DrawerDescription className="text-secondary-foreground text-sm mt-2">
                  {product.description}
                </DrawerDescription>
              </div>
            </div>
          </div>
          <DrawerFooter>
            <Button>ADD TO CART</Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  )
}

export default ProductDetailesDialog

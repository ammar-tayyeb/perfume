import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import Autoplay from 'embla-carousel-autoplay'
import Image from 'next/image'

const Carosl = ({ product }: { product: any }) => {
  return (
    <Carousel
      plugins={[
        Autoplay({
          delay: 3500,
        }),
      ]}
      opts={{
        align: 'start',
        loop: true,
      }}
      className="w-full aspect-square rounded-2xl overflow-hidden relative  shadow-xl"
    >
      <CarouselContent className="">
        <CarouselItem>
          <div className="relative aspect-2.5/3 overflow-hidden shadow-lg rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ">
            <Image
              width={300}
              height={400}
              src={product.image.url}
              alt="Image"
              sizes="(max-width: 768px) 100vw, 50vw"
              className="w-full h-full object-cover"
            />
          </div>
        </CarouselItem>
        {product.secondaryImage?.map((item: any, index: number) => (
          <CarouselItem key={index}>
            <div className="relative aspect-2.5/3 overflow-hidden shadow-lg rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ">
              <Image
                width={300}
                height={400}
                src={item.image.url}
                alt="Image"
                sizes="(max-width: 768px) 100vw, 50vw"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-transparent  p-2 border-none z-10 hover:bg-transparent text-black " />
      <CarouselNext className="absolute top-1/2 right-4 transform -translate-y-1/2  p-2  z-10 border-none bg-transparent hover:bg-transparent text-black" />
    </Carousel>
  )
}

export default Carosl

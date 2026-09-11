'use client'
import Image from 'next/image'
import dynamic from 'next/dynamic'

const ProductDetailesDialog = dynamic(() => import('./ProductDetailesDialog'), {
  ssr: false,
})

const ProductCard = ({ProductData, index} : {ProductData: any, index: number}) => {
  const Data = ProductData.ProductData

  return (
    <div className="" onClick={() => {}}>
      <div
        className={`relative aspect-2.5/3 overflow-hidden shadow-lg rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl `}
      >
        <Image
          src={Data.image.url}
          alt={Data.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover rounded-2xl "
        //   priority={index < 4}
        />
        {/* the Details Bar Over The Image */}
        <div className="absolute top-3 left-3   ">
          <ProductDetailesDialog product={Data} />
        </div>
      </div>
      <div className=" h-10 w-full bottom-0  rounded-b-2xl backdrop-blur-xs  p-4 flex flex-co gap-2 ">
        <div className="flex justify-between items-start gap-2 flex-col ">
          <h4 className=" font-semibold text-sm lg:text-md text-foreground tracking-wide">
            {Data.title}
          </h4>

          <span className="text-secondary-foreground font-semibold text-xs lg:text-md m-0 p-0  ">
            {Data.price} IQD
          </span>
        </div>
      </div>
    </div>
  )
}

export default ProductCard

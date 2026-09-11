import { getT } from 'next-i18next/server';

import ProductCard from './ProductCard';


const ProductsFilter = async (ProductsData: any) => {
  const { t } = await getT('products')

  const products = ProductsData.ProductsData
  {console.log('ProductsData', ProductsData)}

  return (
    <>
      {/* The Products */}
      <div className="px-2 md:px-6 ">
        <h3 className="text-foreground text-2xl font-semibold  mt-10 lg:text-3xl">
          The Collection
        </h3>
        <p className="text-secondary-foreground text-sm  pr-4 ">
          Explore our signature fragrances, crafted with the finest ingredients from around the
          world.
        </p>
        {/* The Products Grid  */}
        <div className="grid grid-cols-2 md:grid-cols-3  lg:grid-cols-4 gap-6 gap-y-10 my-10">
          {products.map((product: any , index: number) => (
            <ProductCard ProductData={product} index={index} key={product.id} />
          ))}
        </div>
      </div>
    </>
  )
}

export default ProductsFilter

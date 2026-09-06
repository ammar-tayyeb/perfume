export const dynamic = 'force-dynamic'
import '@/app/(frontend)/styles.css'
import ProductsFilter from '@/components/ProductsFilter'
import config from '@payload-config'
import { getPayload } from 'payload'

const page = async () => {
  // ✅ داخل الـ component
  const payload = await getPayload({ config })
  const { docs: Products } = await payload
    .find({
      collection: 'products',
      locale: 'en',
      depth: 2,
    })
    .catch(() => ({ docs: [] })) // ✅ لو الـ DB فارغة ارجع array فارغ

  return (
    <div className="bg-background py-2">
      <ProductsFilter ProductsData={Products} />
    </div>
  )
}

export default page

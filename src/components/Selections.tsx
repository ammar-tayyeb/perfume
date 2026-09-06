import type { HomePage, Media } from '@/payload-types';
import config from '@payload-config';
import { getPayload } from 'payload';
import dynamic from 'next/dynamic';


const  Selection = dynamic(() => import('./Selection'), {
    ssr: false, // Disable server-side rendering for this component
})


type PopulatedSelection = {
  id: string
  selectionTitle: string
  selectionDes: string
  image: Media
}

type PopulatedHomePage = Omit<HomePage, 'selections'> & {
  selections: PopulatedSelection[]
}

const Selections = async () => {
  // ✅ داخل الـ component
  const payload = await getPayload({ config })
  const data = await payload.findGlobal({
    slug: 'home-page',
    depth: 1,
  }).catch(() => null) as PopulatedHomePage | null

  // ✅ لو الـ DB فارغة
  if (!data) return null

  const selections = data?.selections ?? []

  return (
    <section className="container mx-auto py-12">
      <div>
        <h3 className="mb-2 text-center text-3xl font-bold tracking-wide text-foreground md:text-4xl xl:hidden">
          Curated Essence
        </h3>
        <hr className="border-t border-gray-300" />
      </div>
      <div className="mt-6 flex flex-col gap-y-16 xl:snap-y xl:snap-mandatory">
        {selections.map((selection: PopulatedSelection, index: number) => (
          <Selection
            selection={selection}
            index={index}
            key={selection.id || index}
          />
        ))}
      </div>
    </section>
  )
}

export default Selections

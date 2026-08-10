import type { HomePage, Media } from '@/payload-types';
import config from '@payload-config';
import { getPayload } from 'payload';

import Selection from './Selection';


type PopulatedSelection = {
  id: string
  selectionTitle: string
  selectionDes: string
  image: Media
}

type PopulatedHomePage = Omit<HomePage, 'selections'> & {
  selections: PopulatedSelection[]
}

const payload = await getPayload({ config })

const Selections = async () => {
  const data = (await payload.findGlobal({
    slug: 'home-page',
    depth: 1,
  })) as PopulatedHomePage

  const selections = data?.selections ?? []

  return (
    <div className="mt-8 flex flex-col items-center">
      <h2 className="text-2xl font-bold">Curated Selections</h2>
      <span className="h-0.75 mt-2 block w-16 bg-black" />

      <div className="mt-4 flex w-full flex-wrap justify-around gap-y-8 ">
        {selections.map((selection: PopulatedSelection) => (
          <Selection selection={selection} key={selection.id} />
        ))}
      </div>
    </div>
  )
}

export default Selections

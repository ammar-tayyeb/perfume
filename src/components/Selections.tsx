import { getPayload } from "payload"
import config from "@payload-config"
import type { HomePage, Media } from "@/payload-types" // ✅ auto-generated types


type PopulatedSelection = {
  id: string
  selectionTitle: string
  selectionDes: string
  image: Media 
}

type PopulatedHomePage = Omit<HomePage, "selections"> & {
  selections: PopulatedSelection[]
}

const payload = await getPayload({ config })

const Selections = async () => {
  const data = (await payload.findGlobal({
    slug: "home-page",
    depth: 1,
  })) as PopulatedHomePage 

  const selections = data?.selections ?? []

  return (
    <div className="mt-8 flex flex-col items-center">
      <h2 className="text-2xl font-bold">Curated Selections</h2>
      <span className="h-0.75 mt-2 block w-16 bg-black" />

      <div className="mt-4 flex w-full flex-wrap justify-around gap-8">
        {selections.map((selection: PopulatedSelection) => (
          <div
            className="flex h-130 w-120 flex-col justify-end gap-6 rounded-2xl p-8"
            key={selection.id}
            style={{
              backgroundImage: `url(${selection.image.url ?? ""})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <h3 className="text-primary-foreground text-3xl font-bold capitalize tracking-wider ">
              {selection.selectionTitle}
            </h3>
            <p className="text-card">{selection.selectionDes}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Selections







import Image from 'next/image';


const Selection = ({ selection }: { selection: any }) => {
  return (
    <div
      className="flex h-120 w-120  p-8 relative aspect-square lg:w-100 lg:h-100 overflow-hidden"
      key={selection.id}
    >
      <Image
        src={selection.image.url ?? ''}
        alt={selection.image.alt}
        unoptimized={true}
        fill

        className="rounded-2xl object-cover aspect-square"
      />
      <div className={'relative'} />
      <h3 className="absolute bottom-1/3 left-1/2 text-xl font-bold text-primary-foreground  transform -translate-x-1/2 translate-y-1/2 text-center tracking-wide">
        {selection.selectionTitle}
      </h3>
      <p className="absolute bottom-1/8 left-1/2 text-sm text-primary-foreground transform -translate-x-1/2 translate-y-1/2 text-center w-[80%]">
        {selection.selectionDes}
      </p>
    </div>
  )
}

export default Selection

import Image from "next/image";

import { Button } from "./ui/button";


const CartItem = () => {
  return (
    <div className="flex flex-col gap-2 bg-accent mx-2 mt-2 rounded-2xl p-4">
    <div className="grid grid-cols-12 gap-4  ">
        <Image src="https://ozrma3o6v3d7l5hb.public.blob.vercel-storage.com/file%20(11).jpg" alt="Product Image" width={80} height={80} className="col-span-4 rounded-lg" />
        <h5 className="col-span-5 text-sm font-semibold text-foreground ">
            ELITE | 100ML | EDP | Unisex
        </h5>
        <span className="col-span-3 text-xs text-secondary-foreground ">
            100,000 IQD
        </span>
    </div>
    <button className="text-secondary-foreground text-sm  text-start hover:underline font-semibold">
        Remove
    </button>

    </div>
  )
}

export default CartItem

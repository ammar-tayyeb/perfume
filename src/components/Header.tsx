import Sidebar from '@/components/sidear';
import Link from 'next/dist/client/link';
import Cart from '@/components/cart';

import { Button } from './ui/button';


const Header = () => {
  return (
    <div className="relative top-0 z-50  h-15 grid grid-cols-3 px-3 py-2 align-middle text-foreground md:px-6 lg:px-10">
      <div className="flex items-center gap-4 lg:w-full lg:justify-start">
        <Sidebar />
      </div>
            <Link className="text-2xl font-bold lg:order-first flex items-center justify-center lg:justify-start" href="/">
            ESSENCE
            </Link>
        <div className=" flex items-center justify-end gap-4 lg:w-full lg:justify-end">
            <Cart  />
        </div>
    </div>
  )
}

export default Header

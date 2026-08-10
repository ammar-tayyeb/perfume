import Sidebar from '@/components/sidear';
import Link from 'next/dist/client/link';
import Cart from '@/components/cart';

import { Button } from './ui/button';


const Header = () => {
  return (
    <div className="relative z-50 flex justify-between items-center h-15 px-10 py-2 align-middle text-foreground ">
      <Sidebar />
      <Link className="text-2xl font-bold " href="/">
        ESSENCE
      </Link>
      <Cart />
    </div>
  )
}

export default Header

import React from 'react'

import Sidebar from '@/components/sidear'
import Cart from '@/components/cart'



const Header = () => {
  return (
    <div className="flex justify-between py-2 px-10 align-middle items-center text-foreground h-15">
      <Sidebar />
      <h2 className="text-2xl font-bold ">ESSENCE</h2>
      <Cart />
    </div>
  )
}

export default Header

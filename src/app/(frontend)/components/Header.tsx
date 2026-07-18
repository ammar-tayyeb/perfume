import React from 'react'
import { Menu, Handbag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Example from '@/components/examples/drawer/left/left-drawer-navigation-menu'
import Cart from '@/components/examples/drawer/right/right-drawer-shopping-cart'



const Header = () => {
  return (
    <div className="flex justify-between py-2 px-10 align-middle items-center text-foreground">
      <Example />
      <h2 className="text-2xl font-bold ">ESSENCE</h2>
      <Cart />
    </div>
  )
}

export default Header

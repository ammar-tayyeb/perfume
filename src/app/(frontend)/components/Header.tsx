import React from 'react'
import { Menu , Handbag } from 'lucide-react';

const Header = () => {
  return (
    <div className='flex justify-between p-2 align-middle items-center text-foreground'>
        
            <Menu  />
        <h2 className='text-2xl font-bold '>
            ESSENCE
        </h2>
            <Handbag  />

    </div>
  )
}

export default Header
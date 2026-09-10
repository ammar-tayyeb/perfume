'use client'

import { useState } from 'react'
import Link from 'next/link'
import {  HelpCircle, Home, Menu, Box } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useParams } from 'next/navigation'

import { useT } from 'next-i18next/client'

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/Products', label: 'Products', icon: Box },
  { href: '/', label: 'Help', icon: HelpCircle },
]

const Sidebar = () => {
  const { t } = useT('common')
  const { lng } = useParams()
  const locale = typeof lng === 'string' ? lng : 'en'
  const isRtl = locale === 'ar'
  const [open, setOpen] = useState(false)

  const closeSidebar = () => setOpen(false)
  const openSidebar = () => setOpen(true)

  const navLinks = navItems.map(({ href, label, icon: Icon }) => ({
    href: `/${locale}${href}`,
    label: t(label),
    icon: Icon,
  }))

  return (
    <div className="flex items-center gap-3">
      <nav className="hidden items-center gap-2 lg:flex">
        {navLinks.map(({ href, label, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </Link>
        ))}
      </nav>

      <Button
        aria-expanded={open}
        aria-controls="mobile-sidebar"
        size="icon"
        variant="outline"
        type="button"
        onPointerDown={openSidebar}
        className="lg:hidden"
        name='burgerMenu'
        aria-label="Open navigation"
        style={{ touchAction: 'manipulation' }}
      >
        <Menu className="h-4 w-4" />
      </Button>

      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
        inert={!open ? '' : undefined}
      >
        <button
          aria-label="Close navigation"
          className="absolute inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
          onPointerDown={closeSidebar}
          type="button"
        />

        <aside
          id="mobile-sidebar"
          className={`absolute top-0 z-50 h-full w-3/4 max-w-sm bg-popover text-popover-foreground shadow-lg rounded-xl transition-all duration-300 ease-out ${
            open
              ? 'translate-x-0 opacity-100'
              : isRtl
                ? 'translate-x-full opacity-0'
                : '-translate-x-full opacity-0'
          } ${isRtl ? 'right-0 border-s' : 'left-0 border-e'}`}
        >
          <div className="flex items-center justify-between border-b p-4">
            <h2 className="font-semibold text-lg">Navigation</h2>
            <Button
              aria-label="Close navigation"
              size="icon-sm"
              variant="ghost"
              onPointerDown={closeSidebar}
              type="button"
            >
              <span className="text-lg leading-none">×</span>
            </Button>
          </div>

          <div className="p-4 ">
            <nav className="space-y-1">
              {navLinks.map(({ href, label, icon: Icon }) => (
                <Button key={label} className="w-full justify-start" variant="ghost" asChild>
                  <Link href={href} onClick={closeSidebar}>
                    <Icon className="mr-3 h-4 w-4" />
                    {label}
                  </Link>
                </Button>
              ))}
            </nav>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default Sidebar

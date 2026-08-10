'use client'

import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { X } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

type DrawerContextValue = {
  modal: boolean
  swipeDirection: 'down' | 'up' | 'left' | 'right'
}

const DrawerContext = React.createContext<DrawerContextValue | null>(null)

function useDrawer() {
  const context = React.useContext(DrawerContext)

  if (!context) {
    throw new Error('useDrawer must be used within a Drawer.')
  }

  return context
}

function Drawer({
  modal = true,
  swipeDirection = 'down',
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root> & {
  swipeDirection?: 'down' | 'up' | 'left' | 'right'
  showSwipeHandle?: boolean
  snapPoints?: unknown
}) {
  const contextValue = React.useMemo(() => ({ modal, swipeDirection }), [modal, swipeDirection])

  return (
    <DrawerContext.Provider value={contextValue}>
      <DialogPrimitive.Root data-slot="drawer" modal={modal} {...props} />
    </DrawerContext.Provider>
  )
}

function DrawerTrigger({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Trigger> & { render?: React.ReactNode }) {
  if ('render' in props && props.render) {
    const { render, ...triggerProps } = props as { render?: React.ReactNode }
    return (
      <DialogPrimitive.Trigger
        asChild
        data-slot="drawer-trigger"
        {...(triggerProps as React.ComponentProps<typeof DialogPrimitive.Trigger>)}
      >
        {render}
      </DialogPrimitive.Trigger>
    )
  }

  return <DialogPrimitive.Trigger data-slot="drawer-trigger" {...props} />
}

function DrawerPortal({ ...props }: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="drawer-portal" {...props} />
}

function DrawerClose({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Close> & { render?: React.ReactNode }) {
  if ('render' in props && props.render) {
    const { render, ...closeProps } = props as { render?: React.ReactNode }
    return (
      <DialogPrimitive.Close
        asChild
        data-slot="drawer-close"
        {...(closeProps as React.ComponentProps<typeof DialogPrimitive.Close>)}
      >
        {render}
      </DialogPrimitive.Close>
    )
  }

  return <DialogPrimitive.Close data-slot="drawer-close" {...props} />
}

function DrawerOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="drawer-overlay"
      className={cn(
        'fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-300 data-[state=closed]:pointer-events-none data-[state=closed]:opacity-0 data-[state=open]:opacity-100',
        className,
      )}
      {...props}
    />
  )
}

function DrawerSwipeHandle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="drawer-swipe-handle"
      aria-hidden="true"
      className={cn('mx-auto h-1.5 w-12 rounded-full bg-muted', className)}
      {...props}
    />
  )
}

function DrawerContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content>) {
  const { modal, swipeDirection } = useDrawer()

  const sideClasses = {
    down: 'inset-x-0 bottom-0 h-auto border-t data-[state=closed]:translate-y-full data-[state=open]:translate-y-0',
    up: 'inset-x-0 top-0 h-auto border-b data-[state=closed]:-translate-y-full data-[state=open]:translate-y-0',
    left: 'inset-y-0 left-0 h-full w-3/4 border-e sm:max-w-sm data-[state=closed]:-translate-x-full data-[state=open]:translate-x-0',
    right:
      'inset-y-0 right-0 h-full w-3/4 border-s sm:max-w-sm data-[state=closed]:translate-x-full data-[state=open]:translate-x-0',
  } as const

  return (
    <DrawerPortal>
      {modal ? <DrawerOverlay /> : null}
      <DialogPrimitive.Content
        data-slot="drawer-content"
        data-side={swipeDirection}
        className={cn(
          'fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg outline-none transition-[transform,opacity,box-shadow] duration-500 ease-out will-change-transform data-[state=closed]:pointer-events-none data-[state=closed]:scale-[0.98] data-[state=closed]:opacity-0 data-[state=open]:scale-100 data-[state=open]:opacity-100',
          sideClasses[swipeDirection],
          className,
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </DrawerPortal>
  )
}

function DrawerHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="drawer-header"
      className={cn('flex shrink-0 flex-col gap-1.5 p-4 pb-0', className)}
      {...props}
    />
  )
}

function DrawerFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn('mt-auto flex shrink-0 flex-col gap-2 p-4 pt-0', className)}
      {...props}
    />
  )
}

function DrawerTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="drawer-title"
      className={cn('font-heading font-medium text-foreground', className)}
      {...props}
    />
  )
}

function DrawerDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="drawer-description"
      className={cn('text-sm text-balance text-muted-foreground', className)}
      {...props}
    />
  )
}

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerSwipeHandle,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
}

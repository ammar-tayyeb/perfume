'use client'

import type { Media } from '@/payload-types'
import Image from 'next/image'
import { motion } from 'motion/react'

type PopulatedSelection = {
  id: string
  selectionTitle: string
  selectionDes: string
  image: Media
}

const Selection = ({ selection, index }: { selection: PopulatedSelection; index: number }) => {
  const isEven = index % 2 === 1

  const smoothEase = [0.22, 1, 0.36, 1] as const

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, x: isEven ? 8 : -8 }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: smoothEase }}
      className={`flex h-[calc(100vh-120px)] w-full flex-col items-center gap-8 xl:snap-start xl:gap-12 ${
        isEven ? 'xl:flex-row-reverse' : 'xl:flex-row'
      } `}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 0 }}
        whileInView={{ opacity: 1, scale: 1.02, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9, ease: smoothEase }}
        className="relative aspect-16/20 w-full  overflow-hidden rounded-2xl shadow-lg lg:w-full xl:w-1/2"
      >
        <Image
          src={selection.image?.url ?? ''}
          alt={selection.image?.alt || selection.selectionTitle}
          priority
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"

          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16, x: isEven ? -8 : 8 }}
        whileInView={{ opacity: 1, y: 0, x: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9, delay: 0.08, ease: smoothEase }}
        whileHover={{ y: -3 }}
        className="flex w-full flex-col justify-center space-y-4 text-center xl:w-1/2 xl:text-right"
      >
        <span className="text-start text-xs font-semibold uppercase tracking-wide text-foreground">
          AlJassmi
        </span>
        <h3 className="text-start text-4xl font-bold tracking-wide text-foreground xl:text-6xl">
          {selection.selectionTitle}
        </h3>
        <p className="mx-auto max-w-lg text-start text-base text-muted-foreground xl:mx-0">
          {selection.selectionDes}
        </p>
      </motion.div>
    </motion.div>
  )
}

export default Selection

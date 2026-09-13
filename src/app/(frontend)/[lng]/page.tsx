export const dynamic = 'force-dynamic'
import '@/app/(frontend)/styles.css';



import HeroSection from '@/components/HeroSection';
import Selections from '@/components/Selections';
import type { Metadata } from 'next';


export default async function Home() {
  return (
    <div className="text-foreground bg-background px-3 pb-10 pt-4 flex-1 min-h-0 overflow-y-auto lg:snap-y lg:snap-mandatory md:px-6 lg:px-10">
      <HeroSection />
      <Selections />
    </div>
  )
}

export async function generateMetadata(): Promise<Metadata> {
  return { title: 'ESSENCE' }
}

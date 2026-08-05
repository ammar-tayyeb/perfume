import HeroSection from '@/components/HeroSection'
import Selections from '@/components/Selections'
import '@/app/(frontend)/styles.css'

export default async function Home() {
  return (
    <div className="text-foreground bg-background px-4 pb-6 ">
      <HeroSection />
      <Selections />
    </div>
  )
}

export async function generateMetadata() {
  return { title: 'ESSENCE' }
}

import HeroSection from '@/components/HeroSection'
import '@/app/(frontend)/styles.css'

export default async function Home() {
  return (
    <div className="text-foreground bg-background px-4 pb-6 ">
      <HeroSection />
    </div>
  )
}

export async function generateMetadata() {
  return { title: 'ESSENCE' }
}

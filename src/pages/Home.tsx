import Hero from '../components/Hero'
import FeatureCards from '../components/FeatureCards'
import SearchBar from '../components/SearchBar'

export default function Home() {
  return (
    <main className="bg-gray-50 min-h-screen flex flex-col items-center">
      <Hero />
      <SearchBar />
      <FeatureCards />
    </main>
  )
}
import { useCallback, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsStrip from './components/StatsStrip'
import FeaturedGrid from './components/FeaturedGrid'
import ArchiveSection from './components/ArchiveSection'
import TimelineSection from './components/TimelineSection'
import DetailModal from './components/DetailModal'
import Footer from './components/Footer'
import { useArchiveData } from './hooks/useArchiveData'

export default function App() {
  const { data, loading, error } = useArchiveData()
  const [selected, setSelected] = useState(null)
  const closeModal = useCallback(() => setSelected(null), [])

  if (loading) return <main className="loading-state">Memuat portofolio…</main>
  if (error) return <main className="loading-state"><strong>Data tidak dapat dimuat.</strong><p>{error}</p></main>
  if (!data) return null

  return (
    <>
      <Navbar />
      <main className="page-shell">
        <Hero profile={data.profile} />
        <StatsStrip items={data.items} />
        <FeaturedGrid items={data.items} onOpen={setSelected} />
        <ArchiveSection items={data.items} onOpen={setSelected} />
        <TimelineSection items={data.items} />
      </main>
      <Footer profile={data.profile} />
      <DetailModal item={selected} onClose={closeModal} />
    </>
  )
}

import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { plants } from '../data/plants'
import { categories } from '../data/categories'

const allValue = 'all'
const uniqueValues = (key) => [...new Set(plants.map((plant) => plant[key]))].sort()

export default function Plants() {
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState(params.get('search') || '')
  const [category, setCategory] = useState(params.get('category') || allValue)
  const [sunlight, setSunlight] = useState(allValue)
  const [maintenance, setMaintenance] = useState(allValue)
  const [type, setType] = useState(allValue)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const results = useMemo(() => plants.filter((plant) => {
    const term = search.trim().toLowerCase()
    const matchesSearch = !term || [plant.name, plant.shortDescription, ...plant.tags].join(' ').toLowerCase().includes(term)
    return matchesSearch && (category === allValue || plant.category === category) && (sunlight === allValue || plant.sunlight === sunlight) && (maintenance === allValue || plant.maintenance === maintenance) && (type === allValue || plant.type === type)
  }), [search, category, sunlight, maintenance, type])

  const setCategoryFilter = (value) => {
    setCategory(value)
    const next = new URLSearchParams(params)
    if (value === allValue) next.delete('category'); else next.set('category', value)
    setParams(next, { replace: true })
  }
  const clearFilters = () => { setSearch(''); setCategoryFilter(allValue); setSunlight(allValue); setMaintenance(allValue); setType(allValue) }
  const activeCount = [search, category !== allValue, sunlight !== allValue, maintenance !== allValue, type !== allValue].filter(Boolean).length

  return (
    <>
      <SEO title="Explore Plants" description="Browse indoor, outdoor, flowering, fruit, vegetable, ornamental, terrace, and exotic plants. Enquire directly on WhatsApp." />
      <PageHero eyebrow="The plant collection" title={<>Find a Plant for<br /><em>Your Kind of Green</em></>} copy="Search by name or refine the collection by the conditions and care level that suit you." image="/images/hero/plants-hero.webp" />
      <section className="catalogue section-pad">
        <div className="container">
          <div className="catalogue-toolbar">
            <label className="search-field"><Search size={19} /><span className="sr-only">Search plants by name</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search plants by name…" /></label>
            <button className="filter-toggle button button--outline" onClick={() => setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={18} /> Filters {activeCount > 0 && <span>{activeCount}</span>}</button>
            <p><b>{results.length}</b> {results.length === 1 ? 'plant' : 'plants'} found</p>
          </div>
          <div className={`filters ${filtersOpen ? 'filters--open' : ''}`}>
            <label>Category<select value={category} onChange={(e) => setCategoryFilter(e.target.value)}><option value={allValue}>All categories</option>{categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
            <label>Sunlight<select value={sunlight} onChange={(e) => setSunlight(e.target.value)}><option value={allValue}>Any light</option>{uniqueValues('sunlight').map((item) => <option key={item}>{item}</option>)}</select></label>
            <label>Maintenance<select value={maintenance} onChange={(e) => setMaintenance(e.target.value)}><option value={allValue}>Any level</option>{uniqueValues('maintenance').map((item) => <option key={item}>{item}</option>)}</select></label>
            <label>Plant type<select value={type} onChange={(e) => setType(e.target.value)}><option value={allValue}>All types</option>{uniqueValues('type').map((item) => <option key={item}>{item}</option>)}</select></label>
            {activeCount > 0 && <button className="clear-filters" onClick={clearFilters}><X size={16} /> Clear all</button>}
          </div>
          {results.length > 0 ? <div className="product-grid catalogue-grid">{results.map((plant, index) => <Reveal key={plant.id} delay={(index % 3) * 0.05}><ProductCard plant={plant} /></Reveal>)}</div> : <div className="empty-state"><span>Nothing growing here yet.</span><h2>No plants match these filters</h2><p>Try a broader search or clear your filters to see the full collection.</p><button className="button button--primary" onClick={clearFilters}>Clear filters</button></div>}
        </div>
      </section>
    </>
  )
}
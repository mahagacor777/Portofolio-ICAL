import { useMemo, useState } from 'react'
import FilterBar from './FilterBar'
import ProjectCard from './ProjectCard'

export default function ArchiveSection({ items, onOpen }) {
  const [filters, setFilters] = useState({ type: 'all', semester: 'all', keyword: '' })
  const types = useMemo(() => [...new Set(items.map((item) => item.type))], [items])
  const semesters = useMemo(() => [...new Set(items.map((item) => item.semester))].sort((a, b) => a - b), [items])

  const filtered = useMemo(() => {
    const keyword = filters.keyword.trim().toLowerCase()
    return items.filter((item) => {
      if (filters.type !== 'all' && item.type !== filters.type) return false
      if (filters.semester !== 'all' && String(item.semester) !== filters.semester) return false
      if (!keyword) return true
      const searchable = [
        item.title,
        item.role,
        item.organizationOrCourse,
        item.summary,
        ...(item.stack || []),
      ].join(' ').toLowerCase()
      return searchable.includes(keyword)
    })
  }, [items, filters])

  const updateFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }))
  const reset = () => setFilters({ type: 'all', semester: 'all', keyword: '' })

  return (
    <section className="section" id="arsip">
      <div className="section-heading">
        <p className="eyebrow">Seluruh catatan</p>
        <h2>Arsip</h2>
      </div>
      <FilterBar types={types} semesters={semesters} filters={filters} onChange={updateFilter} onReset={reset} />
      {filtered.length ? (
        <div className="archive-grid">
          {filtered.map((item) => <ProjectCard key={item.id} item={item} onOpen={onOpen} />)}
        </div>
      ) : (
        <div className="empty-state">
          <strong>Tidak ada hasil</strong>
          <p>Coba ubah kata kunci atau filter pencarian.</p>
          <button type="button" className="button button-primary" onClick={reset}>Reset filter</button>
        </div>
      )}
    </section>
  )
}

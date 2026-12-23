import ProjectCard from './ProjectCard'

export default function FeaturedGrid({ items, onOpen }) {
  return (
    <section className="section" id="unggulan">
      <div className="section-heading">
        <p className="eyebrow">Pilihan utama</p>
        <h2>Unggulan</h2>
      </div>
      <div className="featured-grid">
        {items.filter((item) => item.featured).map((item) => (
          <ProjectCard key={item.id} item={item} onOpen={onOpen} />
        ))}
      </div>
    </section>
  )
}

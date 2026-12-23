export default function StatsStrip({ items }) {
  const semesters = [...new Set(items.map((item) => item.semester))]
  const stats = [
    ['Entri', items.length],
    ['Unggulan', items.filter((item) => item.featured).length],
    ['Semester', semesters.length],
    ['Kategori', new Set(items.map((item) => item.type)).size],
  ]

  return (
    <section className="stats-strip" aria-label="Ringkasan portofolio">
      {stats.map(([label, value]) => (
        <div className="stat" key={label}>
          <strong>{String(value).padStart(2, '0')}</strong>
          <span>{label}</span>
        </div>
      ))}
    </section>
  )
}

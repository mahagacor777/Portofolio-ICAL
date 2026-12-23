export default function TimelineSection({ items }) {
  const semesters = [...new Set(items.map((item) => item.semester))].sort((a, b) => a - b)

  return (
    <section className="section" id="linimasa">
      <div className="section-heading">
        <p className="eyebrow">Perjalanan akademik</p>
        <h2>Linimasa</h2>
      </div>
      <div className="timeline">
        {semesters.map((semester) => (
          <div className="timeline-group" key={semester}>
            <div className="timeline-semester">
              <span>Semester</span>
              <strong>{semester}</strong>
            </div>
            <div className="timeline-items">
              {items.filter((item) => item.semester === semester).map((item) => (
                <article className="timeline-item" key={item.id}>
                  <time>{item.period}</time>
                  <h3>{item.title}</h3>
                  <p className="timeline-role">{item.role}</p>
                  <p>{item.summary}</p>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

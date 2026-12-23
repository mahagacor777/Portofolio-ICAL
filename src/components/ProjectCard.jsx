import MediaImage from './MediaImage'

export default function ProjectCard({ item, onOpen }) {
  return (
    <article className="project-card">
      <button className="project-card-button" type="button" onClick={() => onOpen(item)} aria-label={`Lihat detail ${item.title}`}>
        <div className="project-media">
          <MediaImage item={item} />
          <span className="card-index">{String(item.semester).padStart(2, '0')}</span>
        </div>
        <div className="project-copy">
          <div className="project-meta">
            <span>{item.type}</span>
            <span>Semester {item.semester}</span>
          </div>
          <h3>{item.title}</h3>
          <p>{item.summary}</p>
          <div className="project-role">{item.role}</div>
        </div>
      </button>
    </article>
  )
}

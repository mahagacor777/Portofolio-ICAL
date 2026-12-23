import { useEffect, useState } from 'react'
import MediaImage from './MediaImage'

export default function DetailModal({ item, onClose }) {
  const [isLocked, setIsLocked] = useState(false)

  useEffect(() => {
    if (!item) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setIsLocked(true)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      setIsLocked(false)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [item, onClose])

  if (!item) return null
  const links = [
    ['Bukti', item.media?.proofUrl],
    ['Repository', item.media?.repoUrl],
    ['Demo', item.media?.demoUrl],
    ['Video', item.media?.videoUrl],
  ].filter(([, url]) => url)

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" data-scroll-lock={isLocked}>
        <button className="modal-close" type="button" onClick={onClose} aria-label="Tutup detail">×</button>
        <div className="modal-media"><MediaImage item={item} /></div>
        <div className="modal-content">
          <p className="eyebrow">{item.type} · Semester {item.semester}</p>
          <h2 id="modal-title">{item.title}</h2>
          <dl className="detail-list">
            <div><dt>Peran</dt><dd>{item.role}</dd></div>
            <div><dt>Organisasi / Mata kuliah</dt><dd>{item.organizationOrCourse}</dd></div>
            <div><dt>Periode</dt><dd>{item.period}</dd></div>
          </dl>
          <section><h3>Kontribusi</h3><ul>{item.contributions?.map((text) => <li key={text}>{text}</li>)}</ul></section>
          <section><h3>Kontribusi & hasil</h3><p>{item.context}</p><p><strong>Hasil:</strong> {item.outcome}</p></section>
          {item.stack?.length > 0 && <section><h3>Keahlian</h3><div className="tag-list">{item.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></section>}
          {links.length > 0 && <div className="modal-links">{links.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noreferrer">{label}</a>)}</div>}
        </div>
      </div>
    </div>
  )
}

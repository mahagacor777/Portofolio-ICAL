import { useEffect, useState } from 'react'

export function imageUrl(path) {
  if (!path) return ''
  const cleanPath = path.trim().replace(/\\/g, '/')
  return `${import.meta.env.BASE_URL}${encodeURI(cleanPath)}`
}

export default function MediaImage({ item, className = '' }) {
  const [imgError, setImgError] = useState(false)
  const initials = item.title
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  useEffect(() => setImgError(false), [item.id])

  if (imgError || !item.media?.thumbnail) {
    return (
      <div className={`media-placeholder ${className}`} role="img" aria-label={`Dokumentasi ${item.title}`}>
        <span>{initials}</span>
        <small>{item.type}</small>
      </div>
    )
  }

  return (
    <img
      className={className}
      src={imageUrl(item.media.thumbnail)}
      alt={`Dokumentasi ${item.title}`}
      loading="lazy"
      onError={() => setImgError(true)}
    />
  )
}

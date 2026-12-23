export default function Hero({ profile }) {
  return (
    <header className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">Portofolio · Semester 1—3</p>
        <h1>{profile.name}</h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#arsip">Lihat Arsip</a>
          {profile.cvUrl && profile.cvUrl !== '#'
            ? <a className="button button-secondary" href={profile.cvUrl} download>Unduh CV</a>
            : <span className="button button-secondary is-disabled" aria-disabled="true">CV belum tersedia</span>}
        </div>
      </div>
      <div className="hero-panel" aria-label="Ringkas profil">
        <span className="hero-index">01</span>
        <div>
          <small>Lokasi</small>
          <strong>{profile.location}</strong>
        </div>
        <div>
          <small>Email</small>
          <strong>{profile.email}</strong>
        </div>
      </div>
    </header>
  )
}

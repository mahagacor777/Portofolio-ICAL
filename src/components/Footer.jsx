export default function Footer({ profile }) {
  const socials = Object.entries(profile.socials || {})

  return (
    <footer className="footer" id="kontak">
      <div>
        <p className="eyebrow">Mari terhubung</p>
        <h2>Let's connect.</h2>
      </div>
      <div className="footer-links">
        <a className="button button-primary" href={`mailto:${profile.email}`}>Kirim email</a>
        {socials.map(([label, url]) => (
          <a key={label} href={url} target="_blank" rel="noreferrer">{label}</a>
        ))}
      </div>
      <small>© {new Date().getFullYear()} {profile.name}</small>
    </footer>
  )
}

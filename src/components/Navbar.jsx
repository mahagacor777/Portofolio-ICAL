export default function Navbar() {
  const links = [
    ['Unggulan', '#unggulan'],
    ['Arsip', '#arsip'],
    ['Linimasa', '#linimasa'],
    ['Kontak', '#kontak'],
  ]

  return (
    <nav className="navbar" aria-label="Navigasi utama">
      <a className="brand" href="#top" aria-label="Kembali ke atas">
        <span className="brand-mark">CN</span>
        <span>Portfolio</span>
      </a>
      <div className="nav-links">
        {links.map(([label, href]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </div>
    </nav>
  )
}

import Link from "next/link";

export function Header() {
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="wordmark" href="/">Ismael Kaleeba</Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <Link href="/about">About</Link>
          <Link href="/ventures">Ventures</Link>
          <Link href="/impact">Impact</Link>
          <Link href="/journey">Journey</Link>
          <Link href="/journal">Journal</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <details className="mobile-menu">
          <summary className="menu-button">Menu</summary>
          <nav className="mobile-nav open">
            <Link href="/about">About</Link><Link href="/ventures">Ventures</Link>
            <Link href="/impact">Impact</Link><Link href="/journey">Journey</Link>
            <Link href="/journal">Journal</Link><Link href="/contact">Contact</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div><div className="wordmark">Ismael Kaleeba</div><p style={{color:"#aaa99f",maxWidth:360}}>Entrepreneur · Ecosystem Builder · Founder<br/>Creating opportunities is my obsession.</p></div>
        <div><p className="eyebrow" style={{color:"#b09a67"}}>Explore</p><p><Link href="/ventures">Ventures</Link></p><p><Link href="/impact">Impact</Link></p><p><Link href="/journal">Journal</Link></p></div>
        <div><p className="eyebrow" style={{color:"#b09a67"}}>Connect</p><p><Link href="/contact">Start a conversation</Link></p><p>Kigali, Rwanda · Working across Africa</p></div>
      </div>
      <div className="shell footer-bottom"><span>© {new Date().getFullYear()} Ismael Kaleeba</span><span>01 — 2026</span></div>
    </footer>
  );
}

export function PageShell({ children }) {
  return <><Header /><main>{children}</main><Footer /></>;
}

export function PhotoPlaceholder({label="Authentic photograph to come", height=420}) {
  return <div className="photo-placeholder" style={{minHeight:height}}><span className="photo-label">{label}</span></div>;
}

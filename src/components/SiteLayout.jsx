import { Link } from "react-router-dom";

const expertiseLinks = [
  ["Marine & Coastal", "/expertise/marine-coastal"],
  ["Construction", "/expertise/construction"],
  ["Real Estate", "/expertise/real-estate"],
  ["Building Materials", "/expertise/building-materials"],
  ["Engineering", "/expertise/engineering"],
  ["Equipment Hire", "/expertise/equipment-hire"],
  ["Infrastructure", "/expertise/infrastructure"],
  ["Project Delivery", "/expertise/project-delivery"],
];

export function SiteHeader({ home = false }) {
  if (home) {
    return (
      <header className="home-site-header">
        <div className="nav-shell">
          <div className="nav">
            <Link className="brand" to="/" aria-label="Future Tribes home">
              <img src="/assets/future-tribes-logo-reference.png" alt="Future Tribes International Limited" />
            </Link>
            <nav className="navlinks" id="primary-nav" aria-label="Main navigation">
              <Link to="/about">About Us</Link>
              <a href="#services">Services</a>
              <Link to="/projects">Projects</Link>
              <a href="#partners">Partners</a>
            </nav>
            <button className="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="primary-nav">
              <span />
            </button>
            <div className="nav-auth">
              <Link className="nav-login" to="/account?mode=login">Log in</Link>
              <Link className="navcta" to="/account">Sign up</Link>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="site-header">
      <div className="wrap site-nav">
        <Link className="brand" to="/" aria-label="Future Tribes home">
          <img src="/assets/future-tribes-logo-reference.png" alt="Future Tribes International Limited" />
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          <Link to="/about">About</Link>
          <Link to="/expertise/marine-coastal">Expertise</Link>
          <Link to="/projects">Projects</Link>
          <a href="/#partners">Partners</a>
        </nav>
        <div className="nav-actions nav-account-actions">
          <Link className="nav-account-login" to="/account?mode=login">Log in</Link>
          <Link className="nav-cta nav-account-signup" to="/account">Join the network</Link>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ home = false }) {
  if (home) {
    return (
      <footer className="home-site-footer">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <div className="brand">
              <img src="/assets/future-tribes-header-logo.png" alt="Future Tribes International Limited logo" />
              <div><strong>FUTURE TRIBES</strong><small>INTERNATIONAL LIMITED</small></div>
            </div>
            <p>Building today. Sustaining tomorrow. Marine services, construction, real estate, materials and related infrastructure solutions.</p>
          </div>
          <div><h4>Services</h4><ul><li><a href="#services">Dredging</a></li><li><a href="#services">Reclamation</a></li><li><a href="#services">Shoreline Development</a></li><li><Link to="/expertise/real-estate">Real Estate</Link></li></ul></div>
          <div><h4>Company</h4><ul><li><Link to="/about">About</Link></li><li><a href="#sectors">Sectors</a></li><li><a href="#partners">Partners</a></li><li><a href="mailto:ft2020inc@gmail.com">Contact</a></li></ul></div>
          <div><h4>Connect</h4><ul><li><a href="mailto:ft2020inc@gmail.com">ft2020inc@gmail.com</a></li><li>Lagos</li><li>London</li></ul></div>
        </div>
        <div className="wrap copyright"><span>© 2026 Future Tribes International Limited</span><span>Building Today • Sustaining Tomorrow</span></div>
      </footer>
    );
  }

  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <span>© 2026 Future Tribes International Limited</span>
        <Link to="/projects">Explore project focus</Link>
      </div>
    </footer>
  );
}

export function ExpertiseNav({ current }) {
  return (
    <nav className="sector-nav" aria-label="Explore expertise">
      <div className="wrap">
        {expertiseLinks.map(([label, href]) => (
          <Link key={href} to={href} aria-current={current === href ? "page" : undefined}>
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function PageLayout({ children, pageClassName = "" }) {
  return (
    <div className={pageClassName}>
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}

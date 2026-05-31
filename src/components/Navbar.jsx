import { useState, useEffect } from 'react';

/**
 * Fixed navigation bar.
 * Transparent on hero → gains blur/white background on scroll.
 * Mobile hamburger menu included.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <a href="#hero" className="nav-logo" onClick={(e) => handleNavClick(e, 'hero')}>
        Jatin.
      </a>

      <div className={`nav-links${menuOpen ? ' open' : ''}`}>
        <a href="#hero" onClick={(e) => handleNavClick(e, 'hero')}>
          Home
        </a>
        <a href="#projects" onClick={(e) => handleNavClick(e, 'projects')}>
          Projects
        </a>
        <a href="#marketing" onClick={(e) => handleNavClick(e, 'marketing')}>
          Marketing
        </a>
      </div>

      <button
        className="nav-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

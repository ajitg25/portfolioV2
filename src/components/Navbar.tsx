import { useState, useEffect } from 'react';
import { Coffee, Github, Linkedin, Mail } from 'lucide-react';
import type { SectionId } from '../routes';
import './Navbar.css';

interface NavbarProps {
  scrolled: boolean;
  activeSection: SectionId;
}

const Navbar = ({ scrolled, activeSection }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navItems: { name: string; path: string; section: SectionId }[] = [
    { name: 'Home', path: '/', section: 'home' },
    { name: 'Experience', path: '/experience', section: 'experience' },
    { name: 'Building', path: '/building', section: 'building' },
    { name: 'Freelance', path: '/freelance', section: 'freelance' },
    { name: 'Hackathons', path: '/hackathons', section: 'hackathons' },
    { name: 'Creator', path: '/creator', section: 'creator' },
    { name: 'Hobbies', path: '/hobbies', section: 'hobbies' },
    { name: 'Contact', path: '/contact', section: 'contact' },
  ];

  const handleNavClick = () => {
    setIsOpen(false);
  };

  const socialLinks = (
    <>
      <a
        href="https://github.com/ajitg25"
        target="_blank"
        rel="noopener noreferrer"
        className="nav-social-btn"
        aria-label="GitHub"
      >
        <Github size={16} />
      </a>
      <a
        href="https://linkedin.com/in/ajit-gupta25"
        target="_blank"
        rel="noopener noreferrer"
        className="nav-social-btn"
        aria-label="LinkedIn"
      >
        <Linkedin size={16} />
      </a>
      <a
        href="https://x.com/unfiltered_ajit"
        target="_blank"
        rel="noopener noreferrer"
        className="nav-social-btn"
        aria-label="Twitter / X"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>
      <a
        href="https://medium.com/@ajitg131"
        target="_blank"
        rel="noopener noreferrer"
        className="nav-social-btn"
        aria-label="Medium"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
        </svg>
      </a>
      <a
        href="https://buymeacoffee.com/ajit_gupta"
        target="_blank"
        rel="noopener noreferrer"
        className="nav-social-btn"
        aria-label="Buy me a coffee"
      >
        <Coffee size={16} />
      </a>
      <a href="mailto:ajitg131@gmail.com" className="nav-social-btn" aria-label="Email">
        <Mail size={16} />
      </a>
    </>
  );

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="/" className="logo" onClick={handleNavClick}>
          <span className="logo-text">Ajit Gupta</span>
          <span className="logo-dot">.</span>
        </a>

        <div className={`nav-links ${isOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <a
              key={item.path}
              href={item.path}
              className={`nav-link ${activeSection === item.section ? 'active' : ''}`}
              onClick={handleNavClick}
            >
              {item.name}
            </a>
          ))}

          <div className="nav-drawer-socials">{socialLinks}</div>
        </div>

        <div className="nav-right">
          <button
            className={`hamburger ${isOpen ? 'open' : ''}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

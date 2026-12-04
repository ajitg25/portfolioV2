import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, FileDown } from 'lucide-react';
import './Navbar.css';

interface NavbarProps {
  scrolled: boolean;
  activeSection: string;
}

const Navbar = ({ scrolled, activeSection }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navItems = [
    { name: 'Home', id: 'home', matchIds: ['home'] },
    { name: 'Experience', id: 'internships', matchIds: ['internships', 'education'] },
    { name: 'Freelance', id: 'freelance', matchIds: ['freelance'] },
    { name: 'Skills', id: 'skills', matchIds: ['skills'] },
    { name: 'Building', id: 'building', matchIds: ['building'] },
    { name: 'Hackathons', id: 'hackathons', matchIds: ['hackathons'] },
    { name: 'Hobbies', id: 'hobbies', matchIds: ['hobbies'] },
    { name: 'Contact', id: 'contact', matchIds: ['contact'] },
  ];

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#home" className="logo" onClick={handleNavClick}>
          <span className="logo-text">Ajit Gupta</span>
          <span className="logo-dot">.</span>
        </a>

        <div className={`nav-links ${isOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${item.matchIds.includes(activeSection) ? 'active' : ''}`}
              onClick={handleNavClick}
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="nav-right">
          <div className="nav-socials">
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
              href="mailto:ajitg131@gmail.com"
              className="nav-social-btn"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
          </div>

          <a
            href="/resume.pdf"
            download="Ajit_Gupta_Resume.pdf"
            className="nav-resume-btn"
            aria-label="Download Resume"
            title="Download Resume"
          >
            <FileDown size={14} />
            <span>Resume</span>
          </a>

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

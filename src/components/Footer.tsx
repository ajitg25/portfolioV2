import './Footer.css';

const links = [
  { label: 'GitHub', href: 'https://github.com/ajitg25' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/ajit-gupta25' },
  { label: 'X', href: 'https://x.com/unfiltered_ajit' },
  { label: 'Medium', href: 'https://medium.com/@ajitg131' },
  { label: 'Buy me a coffee', href: 'https://buymeacoffee.com/ajit_gupta' },
  { label: 'Email', href: 'mailto:ajitg131@gmail.com' },
];

const Footer = () => (
  <footer className="footer">
    <div className="container footer-inner">
      <p>© 2026 Ajit Gupta</p>
      <nav className="footer-links" aria-label="Elsewhere">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            {...(link.href.startsWith('http')
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {})}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  </footer>
);

export default Footer;

import './Footer.css';
import { SITE_URL } from '../routes';

const links = [
  { label: 'GitHub', href: 'https://github.com/ajitg25' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/ajit-gupta25' },
  { label: 'X', href: 'https://x.com/unfiltered_ajit' },
  { label: 'Medium', href: 'https://medium.com/@ajitg131' },
  { label: 'Buy me a coffee', href: 'https://buymeacoffee.com/ajit_gupta' },
  { label: 'Email', href: 'mailto:ajitg131@gmail.com' },
];

const prompt = encodeURIComponent(
  `Read ${SITE_URL}/llms.txt and tell me about Ajit Gupta: his experience, projects and what he is best suited for.`
);

const askAi = [
  { label: 'ChatGPT', href: `https://chatgpt.com/?q=${prompt}` },
  { label: 'Claude', href: `https://claude.ai/new?q=${prompt}` },
];

const external = { target: '_blank', rel: 'noopener noreferrer' };

const Footer = () => (
  <footer className="footer">
    <div className="container footer-inner">
      <div className="footer-meta">
        <p>© 2026 Ajit Gupta</p>
        <p className="footer-ai">
          <span>Ask AI about me:</span>
          {askAi.map((a) => (
            <a key={a.label} href={a.href} {...external}>
              {a.label}
            </a>
          ))}
        </p>
      </div>
      <nav className="footer-links" aria-label="Elsewhere">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            {...(link.href.startsWith('http') ? external : {})}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  </footer>
);

export default Footer;

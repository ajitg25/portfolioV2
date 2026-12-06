import { useState } from 'react';
import { ExternalLink, CircleCheck, CircleX, CircleAlert, Copy, Check } from 'lucide-react';
import './Creator.css';

const CREATOR_LINKS: { name: string; url: string; status: 'good' | 'warn' | 'bad'; note?: string }[] = [
  { name: 'Directly', url: 'https://directly.so/for-creators', status: 'good' },
  { name: 'Gott Creators', url: 'https://gottcreators.com/creators', status: 'bad' },
  { name: 'Unfair', url: 'https://unfair.so', status: 'bad' },
  { name: 'Naano', url: 'https://naano.com/creator', status: 'good' },
  { name: 'Pixero', url: 'https://pixero.ai/for-creators', status: 'good' },
  { name: 'Hyperorganic', url: 'https://creators.hyperorganic.ai', status: 'good' },
  { name: 'River (Hackmamba)', url: 'https://river.hackmamba.io/', status: 'good' },
  { name: 'Transformer', url: 'https://transformer.gg/', status: 'good' },
  { name: 'PaidPost', url: 'https://paidpost.net/for-creators', status: 'good' },
  { name: 'Passionfroot', url: 'https://workspace.passionfroot.me/', status: 'warn' },
  { name: 'Tutti', url: 'https://tutti.so/', status: 'warn' },
  { name: 'Celebex', url: 'https://celebex.notpeople.ai/', status: 'warn' },
];

const BRANDS: { name: string; domain: string }[] = [
  { name: 'Thita', domain: 'thita.ai' },
  { name: 'Videngineer', domain: 'videngineer.com' },
  { name: 'Fetchsandbox', domain: 'fetchsandbox.com' },
  { name: 'tinyhumans', domain: 'tinyhumans.ai' },
  { name: 'Xpoz', domain: 'xpoz.ai' },
  { name: 'sarvam', domain: 'sarvam.ai' },
  { name: 'AISA', domain: 'aisa.one' },
];

const BRANDS_TEXT = BRANDS.map((b) => b.name).join(', ');

const Creator = () => {
  const [copied, setCopied] = useState(false);

  const copyBrands = async () => {
    try {
      await navigator.clipboard.writeText(BRANDS_TEXT);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard unavailable; the text box below is selectable
    }
  };

  return (
  <section className="creator section">
    <div className="container">
      <div className="section-header">
        <span className="section-eyebrow">Private</span>
        <h2>Creator Opportunities</h2>
        <p className="section-description">Paid creator programs worth checking.</p>
      </div>
      <ul className="creator-list">
        {CREATOR_LINKS.map((link) => (
          <li key={link.url}>
            <a
              className="creator-link"
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="creator-name">{link.name}</span>
              <span className={`creator-status is-${link.status}`}>
                {link.status === 'good' && <CircleCheck size={18} />}
                {link.status === 'warn' && <CircleAlert size={18} />}
                {link.status === 'bad' && <CircleX size={18} />}
                {link.note && <span>{link.note}</span>}
              </span>
              <span className="creator-url">{link.url.replace(/^https?:\/\//, '')}</span>
              <ExternalLink size={16} />
            </a>
          </li>
        ))}
      </ul>

      <div className="section-header creator-brands-header">
        <h2>Brands I worked with</h2>
      </div>
      <div className="creator-brands-layout">
      <ul className="creator-brands">
        {BRANDS.map((brand) => (
          <li key={brand.domain}>
            <a
              className="creator-brand"
              href={`https://${brand.domain}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="creator-brand-icon">
                {brand.name.charAt(0).toUpperCase()}
                <img
                  src={`https://www.google.com/s2/favicons?domain=${brand.domain}&sz=64`}
                  alt=""
                  onError={(e) => e.currentTarget.remove()}
                />
              </span>
              {brand.name}
            </a>
          </li>
        ))}
      </ul>
        <div className="creator-brands-copy">
          <textarea className="creator-brands-text" readOnly rows={3} value={BRANDS_TEXT} onFocus={(e) => e.currentTarget.select()} />
          <button type="button" className="creator-copy-btn" onClick={copyBrands}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>
    </div>
  </section>
  );
};

export default Creator;

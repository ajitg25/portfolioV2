import { useState } from 'react';
import { ExternalLink, CircleCheck, CircleX, CircleAlert, Copy, Check } from 'lucide-react';
import { BRANDS } from '../data/creatorBrands';
import AutofillTool from './AutofillTool';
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
  { name: 'Airaa', url: 'https://app.airaa.xyz/', status: 'good' },
  { name: 'Slotted', url: 'https://creators.slotted.si/', status: 'good' },
  { name: 'Passionfroot', url: 'https://workspace.passionfroot.me/', status: 'warn' },
  { name: 'Tutti', url: 'https://tutti.so/', status: 'warn' },
  { name: 'Bandwagon', url: 'https://bandwagon.works/', status: 'warn' },
  { name: 'MadeForCollab', url: 'https://www.madeforcollab.com/creators', status: 'warn' },
  { name: 'The Belt', url: 'https://thebelt.lol/', status: 'warn' },
  { name: 'Celebex', url: 'https://celebex.notpeople.ai/', status: 'warn' },
];


const Creator = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied((c) => (c === text ? null : c)), 1500);
    } catch {
      // clipboard unavailable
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

      <AutofillTool />

      <div className="section-header creator-brands-header">
        <h2>Brands I worked with</h2>
      </div>
      <ul className="creator-brand-rows">
        {BRANDS.map((brand) => (
          <li key={brand.domain} className="creator-brand-item">
            <div className="creator-brand-row">
            <a
              className="creator-brand-name"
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
            <span className="creator-url">{brand.domain}</span>
            <button
              type="button"
              className="creator-copy-btn"
              onClick={() => copyText(brand.domain)}
            >
              {copied === brand.domain ? <Check size={16} /> : <Copy size={16} />}
              {copied === brand.domain ? 'Copied' : 'Copy'}
            </button>
            </div>
            {brand.posts.length > 0 && (
              <ul className="creator-posts">
                {brand.posts.map((post, i) => (
                  <li key={post.url}>
                    <a href={post.url} target="_blank" rel="noopener noreferrer">
                      {post.label ?? `Post ${i + 1}`}
                      <ExternalLink size={13} />
                    </a>
                    <button
                      type="button"
                      className="creator-post-copy"
                      onClick={() => copyText(post.url)}
                      aria-label="Copy post link"
                    >
                      {copied === post.url ? <Check size={13} /> : <Copy size={13} />}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  </section>
  );
};

export default Creator;

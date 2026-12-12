import { ArrowUpRight } from 'lucide-react';
import { BRANDS } from '../data/creatorBrands';
import './CreatorWall.css';

const logo = (domain: string) =>
  `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;

const totalPosts = BRANDS.reduce((n, b) => n + b.posts.length, 0);

const XMark = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const CreatorWall = () => (
  <section id="creator" className="creator-page section">
    <div className="container">
      <header className="page-header">
        <h1 className="page-title">Brands I post for</h1>
        <p className="section-description">
          {BRANDS.length} brands, {totalPosts} paid posts on X (@unfiltered_ajit)
        </p>
      </header>

      <div className="wall" style={{ '--n': BRANDS.length } as React.CSSProperties}>
        <a
          className="wall-hub"
          href="https://x.com/unfiltered_ajit"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ajit Gupta on X"
        >
          <XMark />
        </a>
        {BRANDS.map((brand, i) => (
          <div key={brand.name} className="wall-node" style={{ '--i': i } as React.CSSProperties}>
            <span className="wall-spoke" aria-hidden="true" />
            <a
              className="wall-brand"
              href={brand.posts[0].url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${brand.name}: ${brand.posts.length} post${brand.posts.length > 1 ? 's' : ''} on X`}
            >
              <img src={logo(brand.domain)} alt="" width={40} height={40} loading="lazy" />
              <span>{brand.name}</span>
            </a>
          </div>
        ))}
      </div>

      <ul className="creator-list">
        {BRANDS.map((brand) => (
          <li key={brand.name}>
            <span className="creator-list-name">{brand.name}</span>
            <span className="creator-list-posts">
              {brand.posts.map((post, i) => (
                <a key={post.url} href={post.url} target="_blank" rel="noopener noreferrer">
                  {post.label ?? `Post ${i + 1}`}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default CreatorWall;

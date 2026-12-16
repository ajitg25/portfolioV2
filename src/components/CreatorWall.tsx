import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRANDS } from '../data/creatorBrands';
import {
  XCREATOR_COLLABS_URL,
  XCREATOR_FAVICON_URL,
  fetchPublicCollabs,
  type PublicCollabBrand,
} from '../lib/xcreatorCard';
import './CreatorWall.css';

const XCREATOR_HANDLE = 'unfiltered_ajit';

const FALLBACK_BRANDS: PublicCollabBrand[] = BRANDS.map((b) => ({
  name: b.name,
  domain: b.domain,
  posts: b.posts.length,
}));

const CreatorWall = () => {
  const [handle, setHandle] = useState(XCREATOR_HANDLE);
  const [brands, setBrands] = useState<PublicCollabBrand[]>(FALLBACK_BRANDS);

  useEffect(() => {
    const controller = new AbortController();

    fetchPublicCollabs(XCREATOR_HANDLE, controller.signal)
      .then((data) => {
        if (controller.signal.aborted || !data) return;
        setHandle(data.handle || XCREATOR_HANDLE);
        setBrands(data.brands);
      })
      .catch(() => {
        // Keep fallback brands if network request fails
      });

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <section id="creator" className="creator-page section">
      <div className="container">
        <header className="page-header">
          <h1 className="page-title">Brands I&apos;ve worked with</h1>
          <p className="section-description">
            <a href={`https://x.com/${handle}`} target="_blank" rel="noopener noreferrer">
              @{handle}
            </a>
          </p>
        </header>

        <ul className="collab-grid">
          {brands.map((brand) => (
            <li key={`${brand.domain}-${brand.name}`}>
              <a
                href={`https://${brand.domain}`}
                target="_blank"
                rel="noopener noreferrer"
                className="collab-card"
              >
                <span className="collab-card-logo">
                  <span>{brand.name.charAt(0).toUpperCase()}</span>
                  <img
                    src={`${XCREATOR_FAVICON_URL}?domain=${encodeURIComponent(brand.domain)}`}
                    alt=""
                    width={48}
                    height={48}
                    loading="lazy"
                    onLoad={(e) => {
                      if (e.currentTarget.naturalWidth <= 16) {
                        e.currentTarget.remove();
                      }
                    }}
                    onError={(e) => e.currentTarget.remove()}
                  />
                </span>
                <span className="collab-card-name">{brand.name}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="collab-foot">
          <a
            href={XCREATOR_COLLABS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="collab-source"
          >
            <span>xcreators.pages.dev</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CreatorWall;

import { useState, useEffect, useCallback } from 'react';
import { Analytics } from '@vercel/analytics/react';
import './App.css';
import Hero from './components/Hero';
import EducationExperience from './components/EducationExperience';
import Skills from './components/Skills';
import Freelance from './components/Freelance';
import Hackathons from './components/Hackathons';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import LandingCards from './components/LandingCards';
import Hobbies from './components/Hobbies';
import Building from './components/Building';
import Creator from './components/Creator';
import {
  SITE_URL,
  getRouteMeta,
  normalizePathname,
  resolveHashToPath,
} from './routes';

interface AppProps {
  initialPath?: string;
}

function setMetaTag(selector: string, attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

function getInitialPath(initialPath?: string): string {
  if (initialPath) {
    return normalizePathname(initialPath);
  }
  if (typeof window !== 'undefined') {
    if (window.location.hash) {
      const fromHash = resolveHashToPath(window.location.hash);
      if (fromHash) return fromHash;
    }
    return normalizePathname(window.location.pathname);
  }
  return '/';
}

function App({ initialPath }: AppProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activePath, setActivePath] = useState(() => getInitialPath(initialPath));

  const routeMeta = getRouteMeta(activePath);
  const isCreator = activePath === '/creator';
  const activeSection = routeMeta.section;

  const navigateTo = useCallback((nextPath: string, replace = false) => {
    const normalized = normalizePathname(nextPath);
    if (typeof window !== 'undefined') {
      const current = normalizePathname(window.location.pathname);
      if (replace) {
        window.history.replaceState(null, '', normalized);
      } else if (current !== normalized || window.location.hash) {
        window.history.pushState(null, '', normalized);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setActivePath(normalized);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Migrate legacy #section URLs cleanly to path URLs
    if (window.location.hash) {
      const mapped = resolveHashToPath(window.location.hash);
      if (mapped) {
        window.history.replaceState(null, '', mapped);
      }
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    const handlePopState = () => {
      setActivePath(normalizePathname(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleHashChange = () => {
      const mapped = resolveHashToPath(window.location.hash);
      if (mapped) {
        navigateTo(mapped, true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [navigateTo]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const canonicalUrl = `${SITE_URL}${routeMeta.canonicalPath === '/' ? '/' : routeMeta.canonicalPath}`;

    document.title = isCreator ? 'Creator' : routeMeta.title;
    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (isCreator) {
      if (!robots) {
        robots = document.createElement('meta');
        robots.setAttribute('name', 'robots');
        document.head.appendChild(robots);
      }
      robots.setAttribute('content', 'noindex, nofollow');
    } else if (robots) {
      robots.remove();
    }
    setMetaTag('meta[name="description"]', 'name', 'description', routeMeta.description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', routeMeta.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', routeMeta.description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', routeMeta.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', routeMeta.description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [routeMeta, isCreator]);

  const handleAppClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    const anchor = (e.target as HTMLElement | null)?.closest('a[href]');
    if (!anchor) return;
    if (anchor.hasAttribute('download')) return;

    const target = anchor.getAttribute('target');
    if (target && target !== '_self') return;

    const href = anchor.getAttribute('href');
    if (!href || !href.startsWith('/') || href.startsWith('//')) return;

    e.preventDefault();
    navigateTo(href);
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'experience':
        return <EducationExperience />;
      case 'skills':
        return <Skills />;
      case 'freelance':
        return <Freelance />;
      case 'hackathons':
        return <Hackathons />;
      case 'contact':
        return <Contact />;
      case 'hobbies':
        return <Hobbies />;
      case 'building':
        return <Building />;
      case 'home':
      default:
        return (
          <>
            <Hero />
            <LandingCards />
          </>
        );
    }
  };

  if (isCreator) {
    return (
      <div className="app" onClick={handleAppClick}>
        <Navbar scrolled={scrolled} activeSection="home" />
        <main className="main-content">
          <Creator />
        </main>
      </div>
    );
  }

  return (
    <div className="app" onClick={handleAppClick}>
      <Navbar scrolled={scrolled} activeSection={activeSection} />
      <main className="main-content">{renderContent()}</main>
      {activeSection !== 'contact' && <Contact />}
      <Analytics />
    </div>
  );
}

export default App;

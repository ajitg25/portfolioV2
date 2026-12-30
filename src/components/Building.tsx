import { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ExternalLink,
  ClipboardCopy,
  BarChart3,
  Github,
  Sparkles,
} from 'lucide-react';
import './Building.css';

interface BuildingProject {
  role: string;
  name: string;
  period: string;
  type: string;
  link?: string;
  tagline: string;
  /** Logo served from /public/logos. */
  logo?: string;
  /** Simple line icon used when a project has no logo, so every title sits on the same line. */
  icon?: React.ReactNode;
  isCollaboration?: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

interface FunBuild {
  name: string;
  type: string;
  logo: string;
  tagline: string;
  liveUrl: string;
  liveLabel: string;
  repoUrl: string;
  repoLabel: string;
}

const FUN_BUILDS: FunBuild[] = [
  {
    name: 'The Last State',
    type: 'Daily Map Game',
    logo: '/logos/laststate.svg',
    tagline:
      'Every day, everyone in your country secretly votes out one state or province. The most-voted one is eliminated until the last state stands.',
    liveUrl: 'https://thelaststate.pages.dev',
    liveLabel: 'thelaststate.pages.dev',
    repoUrl: 'https://github.com/ajitg25/laststate',
    repoLabel: 'ajitg25/laststate',
  },
  {
    name: 'Gaze Tracker',
    type: 'Browser Video Tool',
    logo: '/logos/gaze-tracker.svg',
    tagline:
      "Upload a video and get it back with a gaze beam drawn from each person's eyes, head-angle stats and a top-down view. Runs entirely in your browser.",
    liveUrl: 'https://gaze-tracker-generator.pages.dev',
    liveLabel: 'gaze-tracker-generator.pages.dev',
    repoUrl: 'https://github.com/ajitg25/gaze-tracker-generator',
    repoLabel: 'ajitg25/gaze-tracker-generator',
  },
  {
    name: 'Open Source Builder',
    type: 'Community Board',
    logo: '/logos/opensourcebuilder.svg',
    tagline:
      'Stuck on a side project? Post your GitHub repo with open issues and PRs for the community to vote on and push forward, plus a directory of OSS credits and sponsors.',
    liveUrl: 'https://opensourcebuilder.pages.dev',
    liveLabel: 'opensourcebuilder.pages.dev',
    repoUrl: 'https://github.com/ajitg25/opensourcebuilder',
    repoLabel: 'ajitg25/opensourcebuilder',
  },
  {
    name: 'Castle Clash',
    type: 'Daily 3D Game',
    logo: '/logos/castleclash.svg',
    tagline:
      'Two countries, two castles and a mountain of boulders. Pick a side and fire rockets over it: the most points when the day ends wins.',
    liveUrl: 'https://castleclash.pages.dev',
    liveLabel: 'castleclash.pages.dev',
    repoUrl: 'https://github.com/ajitg25/castleclash',
    repoLabel: 'ajitg25/castleclash',
  },
  {
    name: 'funbuilds',
    type: 'Game Directory',
    logo: '/logos/funbuilds.svg',
    tagline:
      'An arcade for the games and odd little builds people post on X: trending by post views, a game of the day, and anyone can submit theirs.',
    liveUrl: 'https://funbuilds.pages.dev',
    liveLabel: 'funbuilds.pages.dev',
    repoUrl: 'https://github.com/ajitg25/funbuilds',
    repoLabel: 'ajitg25/funbuilds',
  },
];

const Building = () => {
  const projects: BuildingProject[] = [
    {
      role: 'Creator & Developer',
      name: 'Gitropolis',
      logo: '/logos/gitropolis.png',
      tagline: 'A 3D city where every GitHub developer gets a tower that grows with their commits.',
      period: '2026',
      type: 'Web Application',
      link: 'https://www.gitropolis.space',
      description:
        'An interactive 3D developer city where every GitHub developer gets a permanent plot and a tower whose height reflects their 2026 public commits. Anyone can fly through the skyline, look up a username, read City Chat and share a tower card, all without signing in.',
      responsibilities: [
        'Built a Three.js city engine with instanced roads, towers, vehicles and pedestrians, plus orbit, free-fly and autopilot skyline-tour camera modes',
        'Generated one shared, procedural city that grows outward in rings while every developer keeps the same plot, with towers that grow in place as commits increase',
        'Pulled verified public commit counts from the GitHub GraphQL API and kept them separate from estimated data, excluding private repositories',
        'Added optional GitHub sign-in for City Chat and per-tower guestbooks using Supabase Auth and realtime, and dynamic share cards for X',
      ],
      technologies: [
        'Next.js',
        'Three.js',
        'TypeScript',
        'React',
        'Supabase',
        'GitHub GraphQL API',
        'Tailwind CSS',
        'Vitest',
      ],
    },
    {
      role: 'Creator & Developer',
      name: 'Maskit',
      logo: '/logos/maskit.png',
      tagline: 'Hide faces in photos and video, all in your browser. Now with anonymous stranger chat.',
      period: '2026',
      type: 'Web Application',
      link: 'https://www.maskit.space',
      description:
        'A privacy-first tool that detects faces in images and video, tracks each person across frames and hides them with emoji, blur, pixelation or a solid cover. Everything runs in your browser with no uploads and no accounts. It now also has an anonymous one-to-one stranger chat where shared photos have faces masked before they are sent.',
      responsibilities: [
        'Built 100% on-device face detection and multi-person video tracking with MediaPipe Tasks Vision (WASM), keeping stable IDs through motion and occlusions',
        'Added per-person masking (Emoji, Blur, Pixelate, Solid) with draggable and pinch-resizable emoji, adjustable confidence and manual box corrections',
        'Export happens locally: PNG or JPEG with EXIF stripped, and MP4 or WebM through WebCodecs and Mediabunny with the original audio kept',
        'Launched anonymous stranger chat with no sign-up and nothing stored, where photos and selfie-camera shots are face-masked before they are shared',
        'Shipped feature, how-it-works, privacy and FAQ pages plus a blog of guides, with structured data, to be found in search',
      ],
      technologies: [
        'Next.js',
        'TypeScript',
        'MediaPipe',
        'Supabase',
        'WebCodecs',
        'Zustand',
        'Tailwind CSS',
      ],
    },
    {
      role: 'Creator & Developer',
      name: 'X Creator',
      logo: '/logos/xcreator.svg',
      tagline: 'Workspace for X creators to track paid promo platforms, earnings and brand deals.',
      period: '2026',
      type: 'Web Application',
      link: 'https://xcreators.pages.dev',
      description:
        'A full-stack workspace for X creators to track sponsorship platforms, approval statuses, paid promos and total earnings, alongside a personal directory of brand collaborations with one-click link copying and shareable public collab cards.',
      responsibilities: [
        'Built a paid promo platform tracker with 16 curated starter programs, approval status filters, promo counts and USD earnings totals',
        'Added a Brands Worked With directory with automatic domain favicons, labeled X post links and one-click copying for onboarding forms',
        'Implemented shareable public collaboration cards (/:handle/collabs) with multiple visual templates (network, grid, hub, receipt)',
        'Secured per-user data in an isolated Supabase xcreator schema with Row-Level Security, Google OAuth and SSR prerendered routes on Cloudflare Pages',
      ],
      technologies: [
        'React',
        'TypeScript',
        'Supabase',
        'Vite',
        'Google OAuth',
        'Cloudflare Pages',
      ],
    },
    {
      role: 'Creator & Developer',
      name: 'Only Skills You Need',
      logo: '/logos/skills.svg',
      tagline: 'Free skills that teach AI agents to fix SEO, make launch videos, edit writing and more.',
      period: '2026',
      type: 'Open Source',
      link: 'https://skills.ajitgupta.online',
      description:
        'A library of skills for AI coding agents, with a site to find and install them. Describe what you want your agent to do, and the site picks the matching skills. Each one installs with a single command.',
      responsibilities: [
        'Wrote and collected the skills while building real projects, with credit to the original authors where a skill came from someone else',
        'Built an interactive agent on the home page that pulls in matching skills as you type a task',
        'Set up the site to rebuild from the skill files on every push, so it always matches the GitHub repo',
      ],
      technologies: ['Next.js', 'TypeScript', 'React', 'Canvas', 'Neon Postgres', 'Vercel'],
    },
    {
      role: 'Creator & Developer',
      name: 'LetsCopy',
      icon: <ClipboardCopy size={18} />,
      tagline: 'Copy on one device, paste on another over WiFi. No more emailing yourself.',
      period: '2025',
      type: 'Productivity Tool',
      description:
        'A cross-device clipboard sync tool that removes the need to move text between devices by hand. It solves the common problem of "emailing yourself" by enabling instant copy-paste functionality across all devices connected to the same WiFi network.',
      responsibilities: [
        'Developed a real-time clipboard synchronization engine using Python and socket programming',
        'Implemented a lightweight background service that monitors clipboard changes and broadcasts them to connected peers',
        'Designed a secure local network discovery mechanism to automatically find and connect devices without manual configuration',
        'Created a unified experience for users working across multiple ecosystems (Windows, Mac, Mobile)',
      ],
      technologies: ['Python', 'Networking', 'Sockets', 'Cross-platform', 'Automation'],
    },
    {
      role: 'Ideator & Developer',
      name: 'Twitter-X Analytics',
      icon: <BarChart3 size={18} />,
      tagline: 'Engagement insights for X that usually sit behind a paywall.',
      period: '2025',
      type: 'Web Application',
      link: 'https://twitter-x-analytics.streamlit.app',
      description:
        'An analytics app that gives non-premium users the Twitter/X engagement metrics and performance analysis that are usually locked behind paywalls, so creators can understand their audience.',
      responsibilities: [
        'Built an interactive dashboard using Streamlit to visualize engagement metrics and tweet performance',
        'Developed data processing pipelines to analyze user activity and generate actionable insights',
        'Implemented a user-friendly interface that simplifies complex data into easy-to-understand charts and graphs',
        'Deployed the application on Streamlit Cloud ensuring high availability and easy public access',
      ],
      technologies: ['Python', 'Streamlit', 'Pandas', 'Data Visualization', 'Analytics'],
    },
    {
      role: 'Open Source Contributor',
      name: 'Apache Airflow',
      logo: '/logos/airflow.png',
      tagline: 'Code and docs contributions to the open-source workflow scheduler.',
      period: '2024',
      type: 'Open Source',
      link: 'https://github.com/apache/airflow',
      description:
        'Active contributor to Apache Airflow, a platform created by the community to programmatically author, schedule and monitor workflows. Contributing to the open-source ecosystem to help improve tools used by developers worldwide.',
      responsibilities: [
        'Contributed code improvements and bug fixes to the core repository',
        'Collaborated with the community to discuss features and improvements',
        'Enhanced documentation to assist new users and developers',
      ],
      technologies: ['Python', 'Airflow', 'Git', 'Open Source', 'CI/CD'],
    },
    {
      role: 'Technical Partner',
      name: 'Your Next Big Idea',
      tagline: "Have an idea and need an engineer? Let's build it together.",
      period: 'Future',
      type: 'Collaboration',
      isCollaboration: true,
      description:
        "Have a visionary idea but need the technical expertise to bring it to life? I am actively looking for partners to build impactful solutions with. Whether it's a SaaS product, an AI tool, or a mobile app, let's team up and turn your concept into reality.",
      responsibilities: [
        'End-to-end technical implementation of your idea',
        'Rapid MVP development to validate market fit',
        'Scalable architecture design for long-term growth',
        'Collaborative problem solving and product strategy',
      ],
      technologies: ['Your Vision', '+', 'My Engineering', '=', 'Innovation'],
    },
  ];

  // One panel open at a time; either a project row panel or the Fun Builds collection.
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [funBuildsOpen, setFunBuildsOpen] = useState(false);
  const toggle = (i: number) => {
    setFunBuildsOpen(false);
    setOpenIndex((prev) => (prev === i ? null : i));
  };
  const toggleFunBuilds = () => {
    setOpenIndex(null);
    setFunBuildsOpen((prev) => !prev);
  };

  const featured = projects.slice(0, 3);
  const compact = projects.filter((p) => !p.isCollaboration).slice(3);
  const collab = projects.find((p) => p.isCollaboration);
  const offset = (p: BuildingProject) => projects.indexOf(p);

  const renderPanel = (rowProjects: BuildingProject[]) => {
    const project = rowProjects.find((p) => offset(p) === openIndex);
    if (!project) return null;
    return (
      <div
        className="project-panel"
        style={{ '--i': offset(project) } as React.CSSProperties}
        aria-live="polite"
      >
        <div className="project-panel-intro">
          <h4>{project.name}</h4>
          <p>{project.description}</p>
        </div>
        <ul className="project-panel-list">
          {project.responsibilities.map((item) => (
            <li key={item}>
              <Check size={13} className="item-check" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const renderCard = (project: BuildingProject, isFeatured: boolean) => {
    const i = offset(project);
    const isOpen = openIndex === i;
    let linkLabel: string | null = null;
    if (project.link) {
      const url = new URL(project.link);
      const host = url.host.replace(/^www\./, '');
      linkLabel = host === 'github.com' ? url.pathname.replace(/^\//, '') : host;
    }
    return (
      <article
        key={project.name}
        style={{ '--i': i } as React.CSSProperties}
        className={`project-card bento-card${isFeatured ? ' is-featured' : ''}${isOpen ? ' is-open' : ''}`}
      >
        <div className="project-top">
          {project.logo ? (
            <img
              className="project-logo"
              src={project.logo}
              alt=""
              width={36}
              height={36}
              loading="lazy"
            />
          ) : project.icon ? (
            <span className="project-icon" aria-hidden="true">
              {project.icon}
            </span>
          ) : (
            <span className="project-icon-spacer" />
          )}
          <span className="project-meta">{project.type}</span>
        </div>

        <h3 className="project-name">{project.name}</h3>
        <p className="project-tagline">{project.tagline}</p>

        <div className="project-tags">
          {project.technologies.slice(0, 3).map((tech) => (
            <span key={tech} className="badge">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-actions">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-visit"
            >
              <span className="project-visit-text">{linkLabel}</span>
              <ExternalLink size={13} />
            </a>
          )}
          <button
            type="button"
            className="project-details-toggle"
            onClick={() => toggle(i)}
            aria-expanded={isOpen}
          >
            {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            <span>{isOpen ? 'Hide details' : 'Details'}</span>
          </button>
        </div>

      </article>
    );
  };

  return (
    <section id="building" className="building section">
      <div className="container">
        <header className="page-header">
          <h1 className="page-title">Things I've built</h1>
          <p className="section-description">
            Solo products and open source.
          </p>
        </header>

        <div className="project-grid">
          <div className="project-row project-row-featured">
            {featured.map((project) => renderCard(project, true))}
            {renderPanel(featured)}
          </div>
          <div className="project-row project-row-compact">
            {compact.map((project) => renderCard(project, false))}
            {renderPanel(compact)}
          </div>

          <article className={`project-card bento-card fun-builds-card${funBuildsOpen ? ' is-open' : ''}`}>
            <button
              type="button"
              className="fun-builds-trigger"
              onClick={toggleFunBuilds}
              aria-expanded={funBuildsOpen}
              aria-controls="fun-builds-panel"
            >
              <div className="fun-builds-lead">
                <span className="project-icon fun-builds-icon" aria-hidden="true">
                  <Sparkles size={18} />
                </span>
                <div className="fun-builds-copy">
                  <div className="fun-builds-title-row">
                    <h3 className="project-name">Fun Builds</h3>
                    <span className="project-meta">{FUN_BUILDS.length} Experiments</span>
                  </div>
                  <p className="project-tagline">
                    Totally unique, playful builds shipped just for the fun of it. Click to explore live demos and repos.
                  </p>
                </div>
              </div>

              <div className="fun-builds-right">
                <div className="fun-builds-preview" aria-hidden="true">
                  {FUN_BUILDS.map((build) => (
                    <img
                      key={build.name}
                      className="fun-builds-preview-logo"
                      src={build.logo}
                      alt=""
                      width={28}
                      height={28}
                      loading="lazy"
                    />
                  ))}
                </div>
                <span className="fun-builds-toggle-label">
                  {funBuildsOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  <span>{funBuildsOpen ? 'Hide builds' : 'Open builds'}</span>
                </span>
              </div>
            </button>

            {funBuildsOpen && (
              <div id="fun-builds-panel" className="fun-builds-panel" aria-live="polite">
                {FUN_BUILDS.map((build) => (
                  <div key={build.name} className="fun-build-item">
                    <div className="fun-build-top">
                      <img
                        className="project-logo"
                        src={build.logo}
                        alt=""
                        width={36}
                        height={36}
                        loading="lazy"
                      />
                      <span className="project-meta">{build.type}</span>
                    </div>
                    <h4 className="fun-build-name">{build.name}</h4>
                    <p className="fun-build-tagline">{build.tagline}</p>
                    <div className="fun-build-links">
                      <a
                        href={build.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-visit"
                      >
                        <span className="project-visit-text">{build.liveLabel}</span>
                        <ExternalLink size={13} />
                      </a>
                      <a
                        href={build.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="fun-build-repo"
                      >
                        <Github size={14} />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </article>
        </div>

        {collab && (
          <div className="collab-strip">
            <div>
              <h2>{collab.name}</h2>
              <p>{collab.tagline}</p>
            </div>
            <a href="/contact" className="btn btn-primary">
              <span>Let's Build It</span>
              <ArrowRight size={15} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default Building;

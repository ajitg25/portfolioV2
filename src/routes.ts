export const SITE_URL = 'https://www.ajitgupta.online';
export const OG_IMAGE_URL = `${SITE_URL}/og-image-v2.jpg`;

export type SectionId =
  | 'home'
  | 'experience'
  | 'freelance'
  | 'building'
  | 'hackathons'
  | 'hobbies'
  | 'creator'
  | 'contact';

export interface RouteMeta {
  path: string;
  canonicalPath: string;
  section: SectionId;
  title: string;
  description: string;
  priority: string;
  changefreq: string;
}

export const CANONICAL_ROUTES: RouteMeta[] = [
  {
    path: '/',
    canonicalPath: '/',
    section: 'home',
    title: 'Ajit Gupta | Software Development Engineer',
    description:
      'Ajit Gupta, Software Development Engineer specializing in backend systems, AWS/GCP cloud infrastructure, data engineering, and machine learning.',
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/experience',
    canonicalPath: '/experience',
    section: 'experience',
    title: 'Experience, Education & Skills | Ajit Gupta',
    description:
      'Work experience, education and technical skills of Ajit Gupta: engineering roles at Hinge Health, SASMOS and BMS College of Engineering, plus Python, TypeScript, FastAPI, NestJS, AWS, GCP, Terraform, Databricks, PySpark, Airflow, Kafka and Docker.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/freelance',
    canonicalPath: '/freelance',
    section: 'freelance',
    title: 'Freelance Projects | Ajit Gupta',
    description:
      'Client work and production systems built by Ajit Gupta: multi-tenant GCP/Terraform SaaS, NestJS RBAC SQL migration tools, GitHub Actions CI/CD, and AI automation.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/building',
    canonicalPath: '/building',
    section: 'building',
    title: 'Building & Open Source | Ajit Gupta',
    description:
      'Solo products and open-source work by Ajit Gupta including Maskit, Gitropolis, LetsCopy, Twitter-X Analytics, and Apache Airflow contributions.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/hackathons',
    canonicalPath: '/hackathons',
    section: 'hackathons',
    title: 'Hackathons & Competitions | Ajit Gupta',
    description:
      'Award-winning hackathon projects by Ajit Gupta including SmartLens, KnowMyRecord, Thera-Buddy, PharmaBot (e-Yantra IIT Bombay), and more.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/hobbies',
    canonicalPath: '/hobbies',
    section: 'hobbies',
    title: 'Hobbies & Sketchbook | Ajit Gupta',
    description:
      'Beyond code: digital sketchbook gallery, chess, badminton, swimming, trekking, and hobbies of Ajit Gupta.',
    priority: '0.6',
    changefreq: 'monthly',
  },
  {
    path: '/creator',
    canonicalPath: '/creator',
    section: 'creator',
    title: 'Creator on X | Ajit Gupta',
    description:
      'Brands Ajit Gupta has made paid posts for on X (@unfiltered_ajit), including Thita, Xpoz, Octen, Adaption Labs and Google Labs, with links to every post.',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/contact',
    canonicalPath: '/contact',
    section: 'contact',
    title: 'Contact | Ajit Gupta',
    description:
      'Get in touch with Ajit Gupta for software engineering roles, freelance projects, or technical collaborations.',
    priority: '0.7',
    changefreq: 'yearly',
  },
];

const PATH_ALIASES: Record<string, string> = {
  '/education': '/experience',
  '/internships': '/experience',
  '/skills': '/experience',
  '/home': '/',
};

const HASH_TO_PATH: Record<string, string> = {
  home: '/',
  education: '/experience',
  internships: '/experience',
  experience: '/experience',
  freelance: '/freelance',
  skills: '/experience',
  building: '/building',
  hackathons: '/hackathons',
  hobbies: '/hobbies',
  contact: '/contact',
};

export function normalizePathname(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return PATH_ALIASES[clean] ?? clean;
}

export function resolveHashToPath(hash: string): string | null {
  const key = hash.replace(/^#/, '').trim().toLowerCase();
  return HASH_TO_PATH[key] ?? null;
}

export function getRouteMeta(pathname: string): RouteMeta {
  const normalized = normalizePathname(pathname);
  return CANONICAL_ROUTES.find((r) => r.path === normalized) ?? CANONICAL_ROUTES[0];
}

import { useState } from 'react';
import { Github, ExternalLink, Play, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import './Hackathons.css';
import TeammatesCameraRoll from './teammates';

interface DemoLink {
  label: string;
  url: string;
}

interface HackathonProject {
  name: string;
  event: string;
  position: string;
  tier: 'podium' | 'notable';
  /** Podium finishes only: 1st, 2nd. */
  rank?: string;
  tagline: string;
  description: string;
  technologies: string[];
  achievements: string[];
  link: string;
  githubLink?: string;
  demoLinks?: DemoLink[];
}

interface OtherEntry {
  name: string;
  note: string;
  githubLink: string;
}

const REPO = 'https://github.com/ajitg25/all_hackathons_college_life';

const OTHERS: OtherEntry[] = [
  {
    name: 'Smart India Hackathon, AYUSH Ministry',
    note: 'Selected at college level. Built a hospital locator for AYUSH medicine.',
    githubLink: REPO + '/tree/main/SIH',
  },
  {
    name: 'BuilderCamp, Intel oneAPI',
    note: 'Customer segmentation with up to 9.66x faster clustering using Intel optimizations.',
    githubLink: REPO + '/tree/main/BuilderCamp/customer-segmentation',
  },
  {
    name: 'And more',
    note: 'Hack4Soc, IC Hack, Second-Byte-Success, Silicon Rush, Hackverse and Sentinel Hackathon.',
    githubLink: REPO,
  },
];

/** Removes the trailing emoji from labels like "First Prize 🏆". */
const plainResult = (label: string) => label.replace(/\s*\p{Extended_Pictographic}\uFE0F?/gu, '').trim();

const Hackathons = () => {
  const hackathons: HackathonProject[] = [
    {
      name: 'SmartLens',
      tier: 'podium',
      rank: '1st',
      tagline: 'Smart glasses that describe the world aloud for visually impaired users.',
      event: 'GirlGeekHack - First Hackathon',
      position: 'First Prize 🏆',
      description:
        'Developed an assistive technology solution for visually impaired individuals using smart glasses equipped with object detection capabilities. The system uses OpenCV-based computer vision models to detect objects in real-time and converts visual information into audio feedback through text-to-speech synthesis, enabling blind users to navigate their environment independently.',
      technologies: ['Python', 'OpenCV', 'Computer Vision', 'Text-to-Speech', 'Object Detection'],
      achievements: [
        'Won First Prize at GirlGeekHack - my first hackathon victory',
        'Implemented real-time object detection without using LLMs or OpenAI',
        'Created accessible technology for visually impaired community',
      ],
      link: '#',
      githubLink: 'https://github.com/ajitg25/all_hackathons_college_life/tree/main/GirlGeekHack',
    },
    {
      name: 'KnowMyRecord',
      tier: 'notable',
      tagline: 'Tamper-proof medical records on a blockchain, filled in from scanned reports.',
      event: 'Blockchain Healthcare Hackathon',
      position: 'First Internship Offer 🎯',
      description:
        'Developed a blockchain-based medical records management system for patient data storage and accessibility. Implemented Tesseract OCR to extract data from medical reports and store it securely on a blockchain network. The solution ensures tamper-proof medical records and provides doctors with complete patient medical history throughout their lifetime, enhancing healthcare delivery and patient privacy.',
      technologies: [
        'Blockchain',
        'Tesseract OCR',
        'Python',
        'Smart Contracts',
        'Healthcare Tech',
        'Data Security',
      ],
      achievements: [
        'Received first internship offer from this hackathon project',
        'Built tamper-proof medical records system using blockchain',
        'Implemented OCR for automated data extraction from medical reports',
      ],
      link: 'https://gknowme.onrender.com/',
      githubLink: 'https://github.com/ajitg25/all_hackathons_college_life/tree/main/KnowMyRecord',
    },
    {
      name: 'Thera-Buddy',
      tier: 'podium',
      rank: '2nd',
      tagline: 'A Chrome extension that spots signs of depression while you type and offers support.',
      event: 'Mental Health Hackathon',
      position: 'Second Prize 🥈',
      description:
        'Developed a proactive mental health monitoring system using a Chrome extension that analyzes user typing patterns in real-time. The extension sends completed sentences to a separately hosted NLP model (no data persistence for privacy) to detect depression indicators. When concerning patterns are detected, an integrated GCP-powered chatbot appears, offering empathetic support and allowing users to share their concerns in a safe, private environment.',
      technologies: [
        'Chrome Extension',
        'NLP',
        'Python',
        'GCP Chatbot',
        'Mental Health',
        'Real-time Analysis',
      ],
      achievements: [
        'Won Second Prize at Mental Health Hackathon',
        'Built privacy-focused Chrome extension with no data persistence',
        'Implemented real-time NLP-based depression detection and GCP chatbot integration',
      ],
      link: '#',
      githubLink: 'https://github.com/ajitg25/all_hackathons_college_life/tree/main/Thera-Buddy',
    },
    {
      name: 'PharmaBot',
      tier: 'notable',
      tagline: 'An autonomous delivery robot that finds roads and routes packages.',
      event: 'e-Yantra Robotics Competition - IIT Bombay',
      position: 'Top 25 Nationally 🏅',
      description:
        "Competed in e-Yantra, IIT Bombay's prestigious national robotics competition. Developed an autonomous delivery robot using computer vision to recognize roads, start/end points, and dynamically route unique packages to their destinations. Tested and evaluated the complete system in CoppeliaSim simulation environment.",
      technologies: [
        'OpenCV',
        'Computer Vision',
        'CoppeliaSim',
        'Robotics',
        'Python',
        'Path Planning',
        'Autonomous Systems',
      ],
      achievements: [
        'Ranked in Top 25 nationally in e-Yantra robotics competition',
        'Implemented OpenCV for road recognition and navigation',
        'Built dynamic package delivery routing system',
        'Utilized CoppeliaSim for simulation and testing',
      ],
      link: '#',
      demoLinks: [
        { label: 'Demo-1', url: 'https://youtu.be/tuV2Gui9nZ4' },
        { label: 'Demo-2', url: 'https://youtu.be/oBnQIZAN21g' },
      ],
      githubLink: 'https://github.com/ajitg25/all_hackathons_college_life',
    },
    {
      name: 'YouTube Learning Gamification',
      tier: 'notable',
      tagline: "Quiz questions generated from a video's transcript when it ends.",
      event: 'Warpspeed Hackathon - Lightspeed Ventures',
      position: 'EdTech Innovation 🎓',
      description:
        'Developed a Chrome extension to gamify the YouTube learning experience and verify knowledge retention. The extension automatically detects when a YouTube video ends, extracts the video transcript, and generates contextual MCQs based on the content. Users can test their understanding immediately, transforming passive video watching into active learning with instant feedback on comprehension.',
      technologies: [
        'Chrome Extension',
        'YouTube API',
        'Transcript Processing',
        'MCQ Generation',
        'EdTech',
      ],
      achievements: [
        'Built automated MCQ generation from YouTube video transcripts',
        'Created gamified learning verification system',
        'Transformed passive video consumption into active learning experience',
      ],
      link: '#',
      githubLink: 'https://github.com/ajitg25/all_hackathons_college_life/tree/main/Warpspeed',
    },
    {
      name: 'Multi-Feature Computer Vision System',
      tier: 'podium',
      rank: '2nd',
      tagline: 'One computer vision system for potholes, book reading and object detection.',
      event: 'iNeuron Hackathon',
      position: 'Second Prize 🥈',
      description:
        'Developed a comprehensive computer vision solution combining three key features: pothole detection for road safety, book reading assistance for visually impaired users, and general object detection. The integrated system addressed multiple real-world problems using advanced CV techniques, demonstrating versatility in applying computer vision to solve diverse challenges.',
      technologies: [
        'Computer Vision',
        'Object Detection',
        'OCR',
        'Python',
        'OpenCV',
        'Deep Learning',
      ],
      achievements: [
        'Won Second Prize at iNeuron Hackathon',
        'Built multi-feature CV system: pothole detection + book reading + object detection',
        'Integrated three distinct computer vision applications into one solution',
      ],
      link: '#',
      githubLink:
        'https://github.com/ajitg25/all_hackathons_college_life/tree/main/ineuron-hackathon',
    },
    {
      name: 'Commission-Free Ride Tracking',
      tier: 'notable',
      tagline: 'Ride fares worked out from distance and time, with no commission.',
      event: 'REVA-Hack',
      position: 'Sponsor Track Prize 🏅',
      description:
        'Developed an innovative ride-sharing solution to eliminate dependency on Ola and Uber by removing commission fees. The system automatically tracks ride distance and duration to calculate fair pricing without any middleman charges. Implemented secure authentication using Auth0/Okta, which earned us the sponsor track prize for best use of authentication technology.',
      technologies: ['Auth0/Okta', 'Ride Tracking', 'GPS', 'Authentication', 'Mobile App'],
      achievements: [
        'Won Sponsor Track Prize for Auth0/Okta implementation',
        'Built commission-free ride fare calculation system',
        'Automated distance and time-based pricing without platform fees',
      ],
      link: '#',
      githubLink: 'https://github.com/ajitg25/all_hackathons_college_life/tree/main/REVA-Hack',
    },
    {
      name: 'Malicious Link Detector',
      tier: 'notable',
      tagline: 'A Chrome extension that checks links with an ML model before you open them.',
      event: 'SecureHack - Cybersecurity Hackathon',
      position: 'Security Innovation 🔒',
      description:
        'Developed a proactive cybersecurity solution using a Chrome extension that detects malicious links before users click them. The extension intercepts link clicks, analyzes URLs using a custom-trained ML model (trained on open-source malicious link datasets), and only redirects users if the link is verified as safe. This prevents phishing attacks and malware infections by blocking threats at the source.',
      technologies: [
        'Chrome Extension',
        'Machine Learning',
        'Cybersecurity',
        'Python',
        'Link Analysis',
        'Threat Detection',
      ],
      achievements: [
        'Built real-time malicious link detection system',
        'Trained custom ML model using open-source security datasets',
        'Created proactive security layer preventing phishing and malware attacks',
      ],
      link: '#',
      githubLink: 'https://github.com/ajitg25/all_hackathons_college_life/tree/main/securehack',
    },
  ];

  const [openName, setOpenName] = useState<string | null>(null);
  const toggle = (name: string) => setOpenName((prev) => (prev === name ? null : name));

  const podium = hackathons.filter((h) => h.tier === 'podium');
  const notable = hackathons.filter((h) => h.tier === 'notable');

  const renderLinks = (project: HackathonProject) => (
    <div className="hack-links">
      {project.githubLink && (
        <a
          href={project.githubLink}
          className="hack-link"
          aria-label={`View ${project.name} on GitHub`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github size={16} />
        </a>
      )}
      {project.demoLinks?.map((demo) => (
        <a
          key={demo.url}
          href={demo.url}
          className="hack-demo"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Play size={12} />
          <span>{demo.label}</span>
        </a>
      ))}
      {!project.demoLinks && project.link && project.link !== '#' && (
        <a
          href={project.link}
          className="hack-link"
          aria-label={`Open ${project.name}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink size={16} />
        </a>
      )}
    </div>
  );

  const renderCard = (project: HackathonProject) => {
    const isOpen = openName === project.name;
    const isFirst = project.rank === '1st';
    return (
      <article
        key={project.name}
        style={{ '--i': hackathons.indexOf(project) } as React.CSSProperties}
        className={`hack-card bento-card is-podium${isFirst ? ' is-first' : ''}${
          isOpen ? ' is-open' : ''
        }`}
      >
        <div className="hack-top">
          <span className="hack-rank">{project.rank}</span>
          {renderLinks(project)}
        </div>

        <h3 className="hack-name">{project.name}</h3>
        <div className="hack-event">{`${plainResult(project.position)} · ${project.event}`}</div>
        <p className="hack-tagline">{project.tagline}</p>

        <button
          type="button"
          className="hack-toggle"
          onClick={() => toggle(project.name)}
          aria-expanded={isOpen}
        >
          {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          <span>{isOpen ? 'Hide details' : 'Details'}</span>
        </button>
      </article>
    );
  };

  const renderPanel = (row: HackathonProject[], inline = false) => {
    const project = row.find((p) => p.name === openName);
    if (!project) return null;
    return (
      <div
        className={`hack-panel${inline ? ' is-inline' : ''}`}
        style={{ '--i': hackathons.indexOf(project) } as React.CSSProperties}
        aria-live="polite"
      >
        <div>
          <p>{project.description}</p>
          <div className="hack-tags">
            {project.technologies.map((tech) => (
              <span key={tech} className="badge">
                {tech}
              </span>
            ))}
          </div>
        </div>
        <ul>
          {project.achievements.map((item) => (
            <li key={item}>
              <CheckCircle2 size={14} className="hack-check" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <section id="hackathons" className="hackathons section">
      <div className="container">
        <header className="page-header">
          <h1 className="page-title">Hackathons &amp; competitions</h1>
          <p className="section-description">
            Built in a weekend, judged on the spot. Here is how it went.
          </p>
        </header>

        <div className="hack-group">
          <h2 className="hack-group-title">Podium</h2>
          <div className="hack-row hack-row-podium">
            {podium.map((project) => renderCard(project))}
            {renderPanel(podium)}
          </div>
        </div>

        <div className="hack-group">
          <h2 className="hack-group-title">Other highlights</h2>
          <ul className="hack-list">
            {notable.map((project) => {
              const isOpen = openName === project.name;
              return (
                <li key={project.name} className={`hack-line${isOpen ? ' is-open' : ''}`}>
                  <div className="hack-line-main">
                    <span className="hack-result">{plainResult(project.position)}</span>
                    <div className="hack-line-body">
                      <h3 className="hack-name">{project.name}</h3>
                      <div className="hack-event">{project.event}</div>
                      <p className="hack-tagline">{project.tagline}</p>
                    </div>
                    <div className="hack-line-actions">
                      {renderLinks(project)}
                      <button
                        type="button"
                        className="hack-toggle"
                        onClick={() => toggle(project.name)}
                        aria-expanded={isOpen}
                      >
                        {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        <span>{isOpen ? 'Hide details' : 'Details'}</span>
                      </button>
                    </div>
                  </div>
                  {renderPanel([project], true)}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="hack-group">
          <h2 className="hack-group-title">Took part in</h2>
          <ul className="hack-others">
            {OTHERS.map((entry) => (
              <li key={entry.name}>
                <div>
                  <strong>{entry.name}</strong>
                  <span>{entry.note}</span>
                </div>
                <a
                  href={entry.githubLink}
                  className="hack-link"
                  aria-label={`${entry.name} on GitHub`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={16} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <TeammatesCameraRoll />
    </section>
  );
};

export default Hackathons;

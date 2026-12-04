import {
  EyeOff,
  ClipboardCopy,
  BarChart3,
  Wind,
  Handshake,
  MapPin,
  ExternalLink,
  Github,
  Check,
  ArrowRight,
} from 'lucide-react';
import './Building.css';

interface BuildingProject {
  role: string;
  name: string;
  location: string;
  period: string;
  type: string;
  link?: string;
  isCollaboration?: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
  icon: React.ReactNode;
}

const Building = () => {
  const projects: BuildingProject[] = [
    {
      role: 'Creator & Developer',
      name: 'Maskit',
      location: 'Remote',
      period: '2026',
      type: 'Web Application',
      link: 'https://www.maskit.space',
      description:
        'A privacy-first, browser-based image and video anonymization tool that automatically detects faces, tracks individuals across video frames, and protects identities using emoji masking, blur, pixelation, and solid covers. Every pixel stays on your device with no media uploads, no accounts, and no server-side processing.',
      responsibilities: [
        'Built 100% on-device face detection and multi-person video tracking using MediaPipe Tasks Vision (WASM) with stable IDs across motion and occlusions',
        'Implemented per-person masking styles (Emoji, smooth Blur, Pixelate, and Solid cover) with adjustable confidence thresholds and manual bounding-box corrections',
        'Developed interactive image and video editors with zoom, seekable timelines, uncertain-tracking markers, and side-by-side compare toggles',
        'Enabled local PNG/JPEG export with EXIF metadata stripped and browser-side MP4/WebM video export via WebCodecs and Mediabunny preserving original audio',
      ],
      technologies: [
        'Next.js',
        'React',
        'TypeScript',
        'MediaPipe',
        'WebCodecs',
        'Canvas API',
        'Zustand',
        'Tailwind CSS',
      ],
      icon: <EyeOff size={18} />,
    },
    {
      role: 'Creator & Developer',
      name: 'LetsCopy',
      location: 'Remote',
      period: '2025',
      type: 'Productivity Tool',
      description:
        'A seamless cross-device clipboard synchronization tool designed to eliminate the friction of transferring text between devices. It solves the common problem of "emailing yourself" by enabling instant copy-paste functionality across all devices connected to the same WiFi network.',
      responsibilities: [
        'Developed a real-time clipboard synchronization engine using Python and socket programming',
        'Implemented a lightweight background service that monitors clipboard changes and broadcasts them to connected peers',
        'Designed a secure local network discovery mechanism to automatically find and connect devices without manual configuration',
        'Created a unified experience for users working across multiple ecosystems (Windows, Mac, Mobile)',
      ],
      technologies: ['Python', 'Networking', 'Sockets', 'Cross-platform', 'Automation'],
      icon: <ClipboardCopy size={18} />,
    },
    {
      role: 'Ideator & Developer',
      name: 'Twitter-X Analytics',
      location: 'Remote',
      period: '2025',
      type: 'Web Application',
      link: 'https://twitter-x-analytics.streamlit.app',
      description:
        'An analytics platform designed to democratize access to Twitter/X insights. This tool empowers non-premium users with detailed engagement metrics and performance analysis that are typically locked behind paywalls, helping creators understand their audience better.',
      responsibilities: [
        'Built an interactive dashboard using Streamlit to visualize engagement metrics and tweet performance',
        'Developed data processing pipelines to analyze user activity and generate actionable insights',
        'Implemented a user-friendly interface that simplifies complex data into easy-to-understand charts and graphs',
        'Deployed the application on Streamlit Cloud ensuring high availability and easy public access',
      ],
      technologies: ['Python', 'Streamlit', 'Pandas', 'Data Visualization', 'Analytics'],
      icon: <BarChart3 size={18} />,
    },
    {
      role: 'Open Source Contributor',
      name: 'Apache Airflow',
      location: 'Remote',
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
      icon: <Wind size={18} />,
    },
    {
      role: 'Technical Partner',
      name: 'Your Next Big Idea',
      location: 'Global',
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
      icon: <Handshake size={18} />,
    },
  ];

  return (
    <section id="building" className="building section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Building</span>
          <h2>Building</h2>
          <p className="section-description">My solo projects and entrepreneurial endeavors</p>
        </div>

        <div className="building-list">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`building-card bento-card ${
                project.isCollaboration ? 'collaboration-card' : ''
              }`}
            >
              <div className="building-header">
                <div className="building-title-group">
                  <div className="project-icon-box">{project.icon}</div>
                  <div>
                    <div className="building-name-row">
                      <h3 className="building-role">{project.name}</h3>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="building-icon-link"
                          aria-label={project.name}
                          title={project.link}
                        >
                          {project.link.includes('github.com') ? (
                            <Github size={15} />
                          ) : (
                            <ExternalLink size={15} />
                          )}
                        </a>
                      )}
                    </div>
                    <div className="project-info">
                      <span className="project-role-label">{project.role}</span>
                      <span className="meta-dot">•</span>
                      <span className="location">
                        <MapPin size={13} />
                        {project.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="building-meta">
                  <span className="period-pill">{project.period}</span>
                  <span className="badge">{project.type}</span>
                </div>
              </div>

              <p className="building-description">{project.description}</p>

              {project.link && (
                <div className="project-external-link">
                  <span className="link-label">
                    {project.link.includes('github.com') ? 'Github link:' : 'Website:'}
                  </span>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="website-link"
                  >
                    {project.link}
                  </a>
                </div>
              )}

              <div className="responsibilities-section">
                <h4 className="section-subtitle">
                  {project.isCollaboration ? 'What I Bring to the Table' : 'Key Features'}
                </h4>
                <ul className="responsibilities-list">
                  {project.responsibilities.map((responsibility, idx) => (
                    <li key={idx} className="responsibility-item">
                      <Check size={14} className="item-check" />
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="building-footer-row">
                <div className="technologies-section">
                  <h4 className="section-subtitle">
                    {project.isCollaboration ? 'The Formula' : 'Technologies Used'}
                  </h4>
                  <div className="technologies-list">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.isCollaboration && (
                  <div className="collaboration-action">
                    <a
                      href="#contact"
                      className="btn btn-primary"
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      <span>Let's Build It</span>
                      <ArrowRight size={15} />
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Building;

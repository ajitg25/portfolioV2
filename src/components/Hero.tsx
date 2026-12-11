import { ArrowRight, Mail } from 'lucide-react';
import TopoBackground from './TopoBackground';
import './Hero.css';

const stats = [
  { value: '10+', label: 'Hackathons' },
  { value: '10+', label: 'Projects' },
  { value: '05', label: 'Internships' },
];

const Hero = () => {
  return (
    <section id="home" className="hero section">
      <TopoBackground />
      <div className="container hero-inner">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-dot" aria-hidden="true"></span>
              <span>Available for opportunities</span>
            </div>

            <h1 className="hero-title">
              Building <em>scalable</em> systems &amp; data pipelines.
            </h1>

            <p className="hero-description">
              I'm a Software Developer with 2+ years of experience in backend development, AWS, data
              engineering, and MLOps. I build production-grade applications and optimize large-scale
              data pipelines.
            </p>

            <div className="hero-buttons">
              <a href="/hackathons" className="btn btn-primary">
                <span>View Projects</span>
                <ArrowRight size={16} />
              </a>
              <a href="/contact" className="btn btn-outline">
                <Mail size={16} />
                <span>Get In Touch</span>
              </a>
            </div>
          </div>

          <figure className="hero-visual plate">
            <div className="plate-bar plate-bar-top">
              <span>Fig 01 // Field sketch &amp; scale</span>
              <span>SDE-2 · Hinge Health</span>
            </div>
            <img
              src="/hero-mountains.jpg"
              alt="Minimalist ink sketch of mountains and pine trees"
              width={1000}
              height={671}
              fetchPriority="high"
              decoding="async"
              className="hero-illustration"
            />
            <div className="plate-bar plate-bar-bottom">
              <span>Stack: Python · AWS · PySpark · K8s</span>
              <span>Elev: 2+ yrs</span>
            </div>
          </figure>
        </div>

        <div className="hero-stats-bar">
          {stats.map((stat) => (
            <div className="stat-item" key={stat.label}>
              <div className="stat-number">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;

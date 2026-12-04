import { ArrowRight, Mail, Layers, Code2, Briefcase } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-dot" aria-hidden="true"></span>
              <span>Available for opportunities</span>
            </div>

            <h1 className="hero-title">Hi, I'm Ajit Gupta</h1>

            <p className="hero-subtitle">
              Software Developer passionate about building scalable solutions
            </p>

            <p className="hero-description">
              Have 2+ years of experience in backend development, AWS, data engineering, machine
              learning, and MLOps. Experienced in building production-grade applications and
              optimizing large-scale data pipelines.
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

          <div className="hero-visual">
            <img
              src="/hero-mountains.jpg"
              alt="Minimalist ink sketch of mountains and pine trees"
              width={1000}
              height={671}
              fetchPriority="high"
              decoding="async"
              className="hero-illustration"
            />
          </div>
        </div>

        <div className="hero-stats-bar">
          <div className="stat-item">
            <div className="stat-icon">
              <Code2 size={18} />
            </div>
            <div>
              <div className="stat-number">10+</div>
              <div className="stat-label">Hackathons</div>
            </div>
          </div>

          <div className="stat-divider" aria-hidden="true"></div>

          <div className="stat-item">
            <div className="stat-icon">
              <Layers size={18} />
            </div>
            <div>
              <div className="stat-number">10+</div>
              <div className="stat-label">Projects</div>
            </div>
          </div>

          <div className="stat-divider" aria-hidden="true"></div>

          <div className="stat-item">
            <div className="stat-icon">
              <Briefcase size={18} />
            </div>
            <div>
              <div className="stat-number">5</div>
              <div className="stat-label">Internships</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

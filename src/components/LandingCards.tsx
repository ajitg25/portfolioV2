import {
  GraduationCap,
  Trophy,
  Briefcase,
  Hammer,
  Cpu,
  Mountain,
  CloudCog,
  ArrowUpRight,
} from 'lucide-react';
import './LandingCards.css';

const LandingCards = () => {
  const cards = [
    {
      icon: <GraduationCap size={18} />,
      question: 'Where did this guy study?',
      subtitle: 'Educational Background',
      path: '/experience',
    },
    {
      icon: <Trophy size={18} />,
      question: 'Has he won any hackathons?',
      subtitle: 'Projects & Competitions',
      path: '/hackathons',
    },
    {
      icon: <Briefcase size={18} />,
      question: "What's his work experience?",
      subtitle: 'Internships & Jobs',
      path: '/experience',
    },
    {
      icon: <Hammer size={18} />,
      question: 'What is he building?',
      subtitle: 'Solo Projects',
      path: '/building',
    },
    {
      icon: <Cpu size={18} />,
      question: 'What can he actually do?',
      subtitle: 'Technical Skills',
      path: '/skills',
    },
    {
      icon: <Mountain size={18} />,
      question: 'Does he has a life or only tech?',
      subtitle: 'Hobbies & Interests',
      path: '/hobbies',
    },
  ];

  return (
    <section className="landing-bento">
      <div className="container">
        <div className="landing-bento-header">
          <div>
            <h2>Explore My World</h2>
            <p className="section-description">Click a card to navigate</p>
          </div>
        </div>

        <div className="bento-nav-grid grid grid-3">
          {cards.map((card) => (
            <a key={card.question} href={card.path} className="bento-nav-card bento-card">
              <div className="bento-nav-top">
                <div className="bento-nav-icon">{card.icon}</div>
                <ArrowUpRight size={16} className="bento-nav-arrow" />
              </div>
              <h3 className="bento-nav-question">{card.question}</h3>
              <p className="bento-nav-subtitle">{card.subtitle}</p>
            </a>
          ))}

          <a href="/freelance" className="bento-nav-card bento-nav-wide bento-card">
            <div className="bento-wide-left">
              <div className="bento-nav-icon">
                <CloudCog size={18} />
              </div>
              <div>
                <h3 className="bento-nav-question">Freelance Projects</h3>
                <p className="bento-nav-subtitle">
                  Professional client work and custom solutions
                </p>
              </div>
            </div>
            <ArrowUpRight size={16} className="bento-nav-arrow" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default LandingCards;

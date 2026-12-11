import {
  GraduationCap,
  Trophy,
  Briefcase,
  Hammer,
  Cpu,
  Mountain,
  ArrowUpRight,
} from 'lucide-react';
import './LandingCards.css';

const LandingCards = () => {
  const cards = [
    {
      icon: <GraduationCap size={18} />,
      question: 'Where did this guy study?',
      subtitle: 'BMS College of Engineering',
      path: '/experience',
    },
    {
      icon: <Trophy size={18} />,
      question: 'Has he won any hackathons?',
      subtitle: '10+ hackathons, national and college level',
      path: '/hackathons',
    },
    {
      icon: <Briefcase size={18} />,
      question: "What's his work experience?",
      subtitle: '6 roles including Hinge Health, Samsung and IISc',
      path: '/experience',
    },
    {
      icon: <Hammer size={18} />,
      question: 'What is he building?',
      subtitle: "See what I'm shipping and check the progress",
      path: '/building',
    },
    {
      icon: <Cpu size={18} />,
      question: 'What can he actually do?',
      subtitle: 'The tools I reach for, and what I do with them',
      path: '/experience',
    },
    {
      icon: <Mountain size={18} />,
      question: 'Does he have a life or only tech?',
      subtitle: 'Get to know me better, beyond the code',
      path: '/hobbies',
    },
  ];

  return (
    <section className="landing-bento">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Trail waypoints</span>
          <h2>Explore My World</h2>
          <p className="section-description">Pick a waypoint, or scan the highlights right here.</p>
        </div>

        <div className="bento-nav-grid grid grid-3">
          {cards.map((card) => (
            <a key={card.path + card.question} href={card.path} className="bento-nav-card bento-card">
              <div className="bento-nav-top">
                <div className="bento-nav-id">
                  <span className="bento-nav-icon">{card.icon}</span>
                </div>
                <ArrowUpRight size={16} className="bento-nav-arrow" />
              </div>
              <h3 className="bento-nav-question">{card.question}</h3>
              <p className="bento-nav-subtitle">{card.subtitle}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LandingCards;

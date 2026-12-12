import { ArrowUpRight } from 'lucide-react';
import './LandingCards.css';

const items = [
  {
    question: 'Where did this guy study?',
    detail: 'BMS College of Engineering',
    path: '/experience',
  },
  {
    question: 'Has he won any hackathons?',
    detail: '10+ hackathons, national and college level',
    path: '/hackathons',
  },
  {
    question: "What's his work experience?",
    detail: '6 roles including Hinge Health, Samsung and IISc',
    path: '/experience',
  },
  {
    question: 'What is he building?',
    detail: "See what I'm shipping and check the progress",
    path: '/building',
  },
  {
    question: 'What can he actually do?',
    detail: 'The tools I reach for, and what I do with them',
    path: '/experience',
  },
  {
    question: 'Who has he worked with?',
    detail: 'Brands I have made posts for on X',
    path: '/creator',
  },
  {
    question: 'Does he have a life or only tech?',
    detail: 'Get to know me better, beyond the code',
    path: '/hobbies',
  },
];

const LandingCards = () => (
  <section className="landing-list">
    <div className="container">
      <h2>Explore My World</h2>
      <ul className="landing-items">
        {items.map((item) => (
          <li key={item.question}>
            <a href={item.path} className="landing-item">
              <span className="landing-item-text">
                <span className="landing-question">{item.question}</span>
                <span className="landing-detail">{item.detail}</span>
              </span>
              <ArrowUpRight size={16} className="landing-arrow" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default LandingCards;

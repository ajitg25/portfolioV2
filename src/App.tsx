import { useState, useEffect } from 'react';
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

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      setActiveSection(hash);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    handleHashChange();

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const renderContent = () => {
    switch (activeSection) {
      case 'education':
      case 'internships':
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

  return (
    <div className="app">
      <Navbar scrolled={scrolled} activeSection={activeSection} />
      <main className="main-content">{renderContent()}</main>
      {activeSection !== 'contact' && <Contact />}
      <Analytics />
    </div>
  );
}

export default App;

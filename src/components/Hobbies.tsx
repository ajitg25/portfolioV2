import { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Images } from 'lucide-react';
import './Hobbies.css';
import DigitalSketchbook from './DigitalSketchbook';
import { SKETCHES } from '../data/sketches';

const Hobbies = () => {
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = galleryIndex !== null ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [galleryIndex]);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const distance = Math.max(260, carouselRef.current.clientWidth * 0.65);
    carouselRef.current.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  const sketching = {
    name: 'Sketching',
    desc: 'Visualizing ideas and bringing them to life on paper, much like architectural design.',
  };

  const hobbies = [
    {
      name: 'Chess',
      desc: 'Pattern recognition and forward thinking, the ultimate exercise in logic and strategy.',
      action: {
        text: 'Send a challenge',
        url: 'https://www.chess.com/member/ajitg131',
      },
    },
    {
      name: 'Badminton',
      desc: 'Fast-paced strategic reactions and agility, keeping the mind sharp and active.',
      action: {
        text: 'Join in for the smashes!',
        url: 'https://playo.co/profile/b43246c0-fbea-4ed0-9081-27b5fc95446d',
      },
    },
    {
      name: 'Swimming',
      desc: 'Building endurance and maintaining flow state, essential for long coding sessions.',
    },
    {
      name: 'Trekking',
      desc: 'Exploring the great outdoors, finding adventure and tranquility in nature.',
    },
    {
      name: 'Foosball',
      desc: "Tabletop soccer for honing reflexes and strategic thinking, plus it's a blast!",
    },
  ];

  return (
    <section id="hobbies" className="hobbies section">
      <div className="container">
        <header className="page-header">
          <h1 className="page-title">Hobbies &amp; interests</h1>
          <p className="section-description">
            Beyond the code, here's how I recharge and stay creative.
          </p>
        </header>

        {/* Featured Sketching Horizontal Carousel Card */}
        <div className="sketching-feature-card bento-card">
          <div className="sketching-feature-top">
            <div>
              <h3 className="hobby-name">{sketching.name}</h3>
              <p className="sketching-desc">{sketching.desc}</p>
            </div>

            <div className="sketching-controls">
              <button
                type="button"
                className="carousel-arrow-btn"
                onClick={() => scrollCarousel('left')}
                aria-label="Scroll sketches left"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="carousel-arrow-btn"
                onClick={() => scrollCarousel('right')}
                aria-label="Scroll sketches right"
              >
                <ChevronRight size={16} />
              </button>
              <button
                type="button"
                className="hobby-action-btn"
                onClick={() => setGalleryIndex(0)}
              >
                <Images size={15} />
                <span>View Sketches ({SKETCHES.length})</span>
              </button>
            </div>
          </div>

          <div ref={carouselRef} className="sketch-carousel" aria-label="Sketch gallery carousel">
            {SKETCHES.map((filename, idx) => (
              <button
                key={filename}
                type="button"
                className="sketch-slide"
                onClick={() => setGalleryIndex(idx)}
                aria-label={`Open sketch ${idx + 1}`}
              >
                <img
                  src={`/assets/sketch/${filename}`}
                  alt={`Hand-drawn digital sketch ${idx + 1} by Ajit Gupta`}
                  loading="lazy"
                  className="sketch-slide-img"
                />
              </button>
            ))}
          </div>
        </div>

        <ul className="hobby-list">
          {hobbies.map((hobby) => (
            <li key={hobby.name} className="hobby-row">
              <div>
                <h3 className="hobby-name">{hobby.name}</h3>
                <p className="hobby-desc">{hobby.desc}</p>
              </div>
              {hobby.action && (
                <a
                  href={hobby.action.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hobby-link"
                >
                  <span>{hobby.action.text}</span>
                  <ArrowUpRight size={15} />
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>

      {galleryIndex !== null && (
        <DigitalSketchbook
          initialIndex={galleryIndex}
          onClose={() => setGalleryIndex(null)}
        />
      )}
    </section>
  );
};

export default Hobbies;

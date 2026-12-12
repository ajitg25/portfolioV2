import React, { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { SKETCHES } from '../data/sketches';
import './DigitalSketchbook.css';

interface DigitalSketchbookProps {
  onClose: () => void;
  initialIndex?: number;
}

const DigitalSketchbook: React.FC<DigitalSketchbookProps> = ({ onClose, initialIndex = 0 }) => {
  const [current, setCurrent] = useState(initialIndex);
  const [imgError, setImgError] = useState(false);

  const prev = useCallback(() => {
    setImgError(false);
    setCurrent((c) => (c === 0 ? SKETCHES.length - 1 : c - 1));
  }, []);

  const next = useCallback(() => {
    setImgError(false);
    setCurrent((c) => (c === SKETCHES.length - 1 ? 0 : c + 1));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, prev, next]);

  return (
    <div className="sketchbook-modal" role="dialog" aria-modal="true" aria-label="Digital Sketchbook">
      <div className="sketchbook-overlay" onClick={onClose} />
      <div className="sketchbook-content">
        <div className="sketchbook-topbar">
          <span className="sketchbook-counter">
            Sketch {current + 1} / {SKETCHES.length}
          </span>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close sketchbook">
            <X size={16} />
            <span>Close</span>
          </button>
        </div>

        <div className="sketchbook-gallery">
          <button type="button" className="nav-btn" onClick={prev} aria-label="Previous sketch">
            <ChevronLeft size={20} />
          </button>

          <div className="sketchbook-frame">
            {imgError ? (
              <div className="sketch-img-error">Image not found</div>
            ) : (
              <img
                src={`/assets/sketch/${SKETCHES[current]}`}
                alt={`Sketch ${current + 1}`}
                className="sketch-img"
                onError={() => setImgError(true)}
              />
            )}
          </div>

          <button type="button" className="nav-btn" onClick={next} aria-label="Next sketch">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DigitalSketchbook;

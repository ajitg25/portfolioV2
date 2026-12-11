import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import './Hero.css';

const stats = [
  { value: '10+', label: 'Hackathons' },
  { value: '10+', label: 'Projects' },
  { value: '05', label: 'Internships' },
];

const Hero = () => {
  // Hovering the sketch opens a soft, feathered lens (about 35% of the image) onto a real photo.
  // The lens follows the cursor with a little drag and blooms in and out.
  // Double-click opens the whole photo, which settles into a picture frame.
  type LensMode = 'closed' | 'lens' | 'full';
  const [mode, setMode] = useState<LensMode>('closed');
  const modeRef = useRef<LensMode>('closed');
  const stageRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const lastPointer = useRef<string>('mouse');
  const lens = useRef({ x: 0, y: 0, r: 0, tx: 0, ty: 0, tr: 0, max: 0, raf: 0 });
  const reduceMotion = useRef(false);

  const changeMode = (next: LensMode) => {
    modeRef.current = next;
    setMode(next);
  };

  const paint = () => {
    const stage = stageRef.current;
    const layer = layerRef.current;
    const ring = ringRef.current;
    if (!stage || !layer || !ring) return;
    const l = lens.current;
    stage.style.setProperty('--lx', `${l.x}px`);
    stage.style.setProperty('--ly', `${l.y}px`);
    stage.style.setProperty('--lr', `${Math.max(l.r, 0.01)}px`);
    layer.style.opacity = l.r > 0.5 ? '1' : '0';
    // The halo fades in with the lens and fades away as the lens grows past its normal size
    const t = l.r / Math.max(l.max, 1);
    ring.style.opacity = String(t <= 1 ? t : Math.max(0, 2 - t));
    const d = Math.min(l.r, l.max) * 1.8;
    ring.style.width = `${d}px`;
    ring.style.height = `${d}px`;
    ring.style.transform = `translate(${l.x - d / 2}px, ${l.y - d / 2}px)`;
  };

  const tick = () => {
    const l = lens.current;
    l.x += (l.tx - l.x) * 0.2;
    l.y += (l.ty - l.y) * 0.2;
    l.r += (l.tr - l.r) * 0.1;
    paint();
    const settled =
      Math.abs(l.tx - l.x) < 0.3 && Math.abs(l.ty - l.y) < 0.3 && Math.abs(l.tr - l.r) < 0.5;
    if (settled) {
      l.x = l.tx;
      l.y = l.ty;
      l.r = l.tr;
      paint();
      l.raf = 0;
    } else {
      l.raf = requestAnimationFrame(tick);
    }
  };

  const run = () => {
    const l = lens.current;
    if (reduceMotion.current) {
      l.x = l.tx;
      l.y = l.ty;
      l.r = l.tr;
      paint();
      return;
    }
    if (!l.raf) l.raf = requestAnimationFrame(tick);
  };

  useEffect(() => {
    reduceMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const l = lens.current;
    return () => {
      if (l.raf) cancelAnimationFrame(l.raf);
    };
  }, []);

  /** Position inside the stage for a pointer (or the centre when there is none). */
  const localPoint = (clientX?: number, clientY?: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return null;
    return {
      rect,
      x: clientX === undefined ? rect.width / 2 : clientX - rect.left,
      y: clientY === undefined ? rect.height / 2 : clientY - rect.top,
    };
  };

  const openLens = (clientX?: number, clientY?: number) => {
    const pt = localPoint(clientX, clientY);
    if (!pt) return;
    const l = lens.current;
    // Lens area is about 35% of the image area: pi * r^2 = 0.35 * w * h
    l.max = Math.sqrt((0.35 * pt.rect.width * pt.rect.height) / Math.PI);
    if (l.r < 1) {
      l.x = pt.x;
      l.y = pt.y;
    }
    l.tx = pt.x;
    l.ty = pt.y;
    l.tr = l.max;
    changeMode('lens');
    run();
  };

  const closeLens = () => {
    lens.current.tr = 0;
    changeMode('closed');
    run();
  };

  /** Grow the lens until it covers the whole stage, then the photo sits in its frame. */
  const openFull = (clientX?: number, clientY?: number) => {
    const pt = localPoint(clientX, clientY);
    if (!pt) return;
    const l = lens.current;
    l.max = Math.sqrt((0.35 * pt.rect.width * pt.rect.height) / Math.PI);
    if (l.r < 1) {
      l.x = pt.x;
      l.y = pt.y;
    }
    l.tx = pt.x;
    l.ty = pt.y;
    const farthest = Math.max(
      Math.hypot(pt.x, pt.y),
      Math.hypot(pt.rect.width - pt.x, pt.y),
      Math.hypot(pt.x, pt.rect.height - pt.y),
      Math.hypot(pt.rect.width - pt.x, pt.rect.height - pt.y)
    );
    // The lens is solid out to 42% of its radius, so scale up until that reaches the far corner
    l.tr = farthest / 0.4;
    changeMode('full');
    run();
  };

  const moveLens = (clientX: number, clientY: number) => {
    const pt = localPoint(clientX, clientY);
    if (!pt || modeRef.current !== 'lens') return;
    lens.current.tx = pt.x;
    lens.current.ty = pt.y;
    run();
  };

  const handleEnter = (e: ReactPointerEvent) => {
    if (e.pointerType === 'mouse' && modeRef.current === 'closed') openLens(e.clientX, e.clientY);
  };

  const handleMove = (e: ReactPointerEvent) => {
    if (e.pointerType === 'mouse') moveLens(e.clientX, e.clientY);
  };

  const handleLeave = (e: ReactPointerEvent) => {
    if (e.pointerType === 'mouse' && modeRef.current === 'lens') closeLens();
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    if (modeRef.current === 'full') openLens(e.clientX, e.clientY);
    else openFull(e.clientX, e.clientY);
  };

  /** Touch, pen and keyboard step through: closed, lens, full photo, closed. */
  const stepMode = (clientX?: number, clientY?: number) => {
    if (modeRef.current === 'closed') openLens(clientX, clientY);
    else if (modeRef.current === 'lens') openFull(clientX, clientY);
    else closeLens();
  };

  const handleClick = (e: React.MouseEvent) => {
    if (lastPointer.current === 'mouse') return;
    stepMode(e.clientX, e.clientY);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      stepMode();
    } else if (e.key === 'Escape') {
      closeLens();
    }
  };

  return (
    <section id="home" className="hero section">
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
            <div
              ref={stageRef}
              className={`hero-stage is-${mode}`}
              role="button"
              tabIndex={0}
              aria-pressed={mode !== 'closed'}
              aria-label="Show the photo behind the sketch"
              onPointerEnter={handleEnter}
              onPointerMove={handleMove}
              onPointerLeave={handleLeave}
              onPointerDown={(e) => {
                lastPointer.current = e.pointerType;
              }}
              onClick={handleClick}
              onDoubleClick={handleDoubleClick}
              onKeyDown={handleKeyDown}
              onFocus={(e) => {
                if (e.currentTarget.matches(':focus-visible') && modeRef.current === 'closed') openLens();
              }}
              onBlur={() => {
                if (modeRef.current === 'lens') closeLens();
              }}
            >
              <img
                src="/hero-mountains.jpg"
                alt="Minimalist ink sketch of mountains and pine trees"
                width={1000}
                height={671}
                fetchPriority="high"
                decoding="async"
                className="hero-illustration"
              />
              <div ref={layerRef} className="hero-photo-layer">
                <div className="hero-frame">
                  <img
                    src="/hero-trek.jpg"
                    alt="Resting on a rock in a green mountain valley beneath misty cliffs"
                    width={1050}
                    height={750}
                    decoding="async"
                    className="hero-photo"
                  />
                </div>
              </div>
              <span ref={ringRef} className="hero-lens-ring" aria-hidden="true" />
            </div>
            <div className="plate-bar plate-bar-bottom">
              <span>Stack: Python · TypeScript · AWS · PySpark · K8s</span>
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

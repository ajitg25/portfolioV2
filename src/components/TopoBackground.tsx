import './TopoBackground.css';

/** Faint topographic contour lines, decorative only. */
const TopoBackground = () => (
  <svg className="topo-bg" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="topo-pattern" width="400" height="400" patternUnits="userSpaceOnUse">
        <path d="M0,100 Q100,40 200,100 T400,100" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M0,160 Q120,90 220,170 T400,150" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M0,240 Q90,190 210,250 T400,230" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M0,320 Q150,260 260,330 T400,310" fill="none" stroke="currentColor" strokeWidth="1" />
        <ellipse cx="300" cy="120" rx="60" ry="30" fill="none" stroke="currentColor" strokeWidth="1" />
        <ellipse cx="300" cy="120" rx="35" ry="16" fill="none" stroke="currentColor" strokeWidth="1" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#topo-pattern)" />
  </svg>
);

export default TopoBackground;

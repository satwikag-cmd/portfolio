import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TECH_STACK = [
  {
    name: 'Go',
    color: '#00ADD8',
    orbit: { x: 145, y: -235, rot: -14, scale: 0.72 },
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 10h6M2 13h5M4 16h4" strokeLinecap="round" />
        <circle cx="15.5" cy="12" r="5" />
        <path d="M15.5 12h4.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    color: '#3C873A',
    orbit: { x: 215, y: -290, rot: 10, scale: 0.72 },
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <polygon points="12 2 21 7 21 17 12 22 3 17 3 7" />
        <path d="M9 15V9l6 6V9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'PostgreSQL',
    color: '#336791',
    orbit: { x: 300, y: -310, rot: -8, scale: 0.72 },
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
        <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
      </svg>
    ),
  },
  {
    name: 'Redis',
    color: '#DC382D',
    orbit: { x: 385, y: -285, rot: 12, scale: 0.72 },
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <polygon points="12 3 21 7.5 12 12 3 7.5" />
        <path d="M3 12l9 4.5 9-4.5" />
        <path d="M3 16.5l9 4.5 9-4.5" />
      </svg>
    ),
  },
  {
    name: 'Kafka',
    color: '#231F20',
    orbit: { x: 440, y: -220, rot: -12, scale: 0.72 },
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <circle cx="12" cy="12" r="2.5" />
        <circle cx="12" cy="4.5" r="2" />
        <circle cx="18.5" cy="16" r="2" />
        <circle cx="5.5" cy="16" r="2" />
        <path d="M12 9.5v-3M14.2 13.3l2.6 1.6M9.8 13.3l-2.6 1.6" />
      </svg>
    ),
  },
  {
    name: 'Docker',
    color: '#2496ED',
    orbit: { x: 455, y: -140, rot: 9, scale: 0.72 },
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="4" y="10" width="3.5" height="3.5" />
        <rect x="8.5" y="10" width="3.5" height="3.5" />
        <rect x="13" y="10" width="3.5" height="3.5" />
        <rect x="8.5" y="5.5" width="3.5" height="3.5" />
        <path d="M2 14.5h18c-.5 3.5-3.5 5.5-8.5 5.5S4 18 2 14.5Z" />
      </svg>
    ),
  },
  {
    name: 'Kubernetes',
    color: '#326CE5',
    orbit: { x: 410, y: -65, rot: -8, scale: 0.72 },
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <polygon points="12 2 20 6.5 21 15.5 12 22 3 15.5 4 6.5" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M12 9.5V4M14.2 13.2l4.5 2.5M9.8 13.2l-4.5 2.5" />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    color: '#3178C6',
    orbit: { x: 115, y: -155, rot: 10, scale: 0.72 },
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 11h5M10.5 11v6M17 12c-.5-.6-1.5-.8-2.2-.3-.7.5-.7 1.4 0 1.9l1.7.9c.7.5.7 1.5 0 2-.8.5-1.9.3-2.5-.4" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function TechCore() {
  const sectionRef = useRef(null);
  const iconRefs = useRef([]);
  const labelRefs = useRef([]);
  const lineRef = useRef(null);
  const [aligned, setAligned] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const applyProgress = (p) => {
      const globalT = Math.min(1, Math.max(0, p));
      setAligned(globalT > 0.82);

      if (lineRef.current) {
        lineRef.current.style.transform = `scaleX(${Math.max(0, (globalT - 0.25) / 0.75)})`;
      }

      const isMobile = window.innerWidth < 760;
      const spacing = isMobile
        ? Math.min(48, (window.innerWidth - 40) / TECH_STACK.length)
        : Math.min(126, (window.innerWidth - 140) / TECH_STACK.length);
      const totalWidth = (TECH_STACK.length - 1) * spacing;

      TECH_STACK.forEach((item, idx) => {
        const el = iconRefs.current[idx];
        const lbl = labelRefs.current[idx];
        if (!el) return;

        // Clean arc strictly outside Harsha's head/shoulders
        const total = TECH_STACK.length;
        const frac = idx / (total - 1); // 0 -> 1
        const angle = -Math.PI * 0.72 + frac * (Math.PI * 0.8);
        const arcRadius = isMobile ? 120 : 210;
        const arcCenterX = isMobile ? 115 : 335;
        const arcCenterY = isMobile ? -130 : -175;

        const startX = arcCenterX + Math.cos(angle) * arcRadius;
        const startY = arcCenterY + Math.sin(angle) * arcRadius;
        const startRot = (frac - 0.5) * 14;
        const startScale = 0.76;

        // Target horizontal line from left to right below "Harsha's Tech Core"
        const endX = idx * spacing - totalWidth / 2;
        const endY = 0;

        const stagger = idx * 0.032;
        const localT = Math.min(1, Math.max(0, (globalT - stagger) / (1 - stagger * 0.7)));
        const ease =
          localT < 0.5
            ? 4 * localT * localT * localT
            : 1 - Math.pow(-2 * localT + 2, 3) / 2;

        // Sweep outward around the right/bottom of "Core" rather than cutting through letters
        const swingRight = Math.sin(ease * Math.PI) * (isMobile ? 45 : 110);
        const dropDown = Math.sin(ease * Math.PI) * 35;

        const x = startX + (endX - startX) * ease + swingRight;
        const y = startY + (endY - startY) * ease + dropDown;
        const rot = startRot * (1 - ease);
        const scale = startScale + (1 - startScale) * ease;

        el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg) scale(${scale})`;

        if (lbl) {
          lbl.style.opacity = String(Math.max(0, (ease - 0.6) / 0.4));
        }
      });
    };

    applyProgress(0);

    const ctx = gsap.context(() => {
      // Unpinned natural scroll scrub — wider span + higher scrub lag for a slower, graceful glide
      ScrollTrigger.create({
        trigger: section,
        start: 'top 68%',
        end: 'bottom 25%',
        pin: false,
        scrub: 1.4,
        onUpdate: (self) => {
          applyProgress(self.progress);
        },
      });
    }, sectionRef);

    const onResize = () => applyProgress(0);
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      ctx.revert();
    };
  }, []);

  return (
    <section id="tech-core" ref={sectionRef} className="techcore-section">
      <div className="techcore-stage">
        <span className="techcore-kicker">
          {aligned ? 'CORE STACK' : 'SCROLL TO ALIGN STACK'}
        </span>

        {/* Centerpiece Headline + Minimal Editorial Figure Sitting on Edge of "Core" */}
        <div className="techcore-title-wrap">
          <h2 className="techcore-title">
            Harsha’s Tech{' '}
            <span className="techcore-core-anchor">
              <em>Core</em>

              {/* Clean minimalist editorial silhouette/vector sitting on the ledge with legs dangling */}
              <svg
                className="techcore-seated-harsha"
                viewBox="0 0 120 165"
                fill="none"
                aria-label="Harsha sitting on the edge of Core with legs dangling"
              >
                {/* Seated torso leaning slightly forward */}
                <path
                  d="M42 58c1-9 9-14 20-13 10 1 17 7 17 16l-1 31H41l1-34Z"
                  fill="#191817"
                />
                {/* Cream collar / tee accent */}
                <path
                  d="M51 46c4 4 12 4 16 0"
                  stroke="#f6f2ea"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* Arms resting casually on the ledge */}
                <path
                  d="M43 60c-7 9-8 19-5 30"
                  stroke="#191817"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  d="M77 61c6 9 7 19 4 29"
                  stroke="#191817"
                  strokeWidth="8"
                  strokeLinecap="round"
                />

                {/* Legs dangling down over the front of "Core" */}
                <path
                  d="M44 90h14l-3 48c-.5 4-6 4-7 0l-4-48Z"
                  fill="#141312"
                />
                <path
                  d="M61 90h15l4 44c.4 4-5 5-7 1l-12-45Z"
                  fill="#262422"
                />
                {/* Minimal flame-orange sneakers */}
                <rect x="44" y="138" width="15" height="6.5" rx="3.2" fill="#ff4d1c" />
                <rect x="69" y="135" width="15" height="6.5" rx="3.2" fill="#ff4d1c" />

                {/* Clean 3/4 profile head (no goofy cartoon face) */}
                <path
                  d="M48 26c0-10 6-16 14-16 9 0 15 6 15 16 0 9-5 16-14 16-8 0-15-6-15-16Z"
                  fill="#c88d65"
                />
                {/* Swept dark hair + sleek headphones */}
                <path
                  d="M47 25c0-12 8-18 17-18 8 0 14 5 14 14-5-4-12-6-20-4-5 1-9 4-11 8Z"
                  fill="#141312"
                />
                <path
                  d="M46 25a16 16 0 0 1 32 0"
                  stroke="#2b2927"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <rect x="44" y="21" width="5" height="10" rx="2.5" fill="#ff4d1c" />
                {/* Minimal glasses bridge & rim in 3/4 profile */}
                <circle cx="67" cy="26" r="4.5" stroke="#141312" strokeWidth="1.5" fill="rgba(255,255,255,0.14)" />
                <line x1="71.5" y1="26" x2="76" y2="26" stroke="#141312" strokeWidth="1.3" />
                {/* Subtle beard shadow */}
                <path
                  d="M62 38c5 0 11-2 13-6"
                  stroke="#1c1816"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </div>

        <div ref={lineRef} className="techcore-divider-line" aria-hidden="true" />

        {/* Horizontal Target Row */}
        <div className="techcore-row-anchor">
          {TECH_STACK.map((item, idx) => (
            <div
              key={item.name}
              ref={(el) => (iconRefs.current[idx] = el)}
              className="techcore-icon-node"
              title={item.name}
            >
              <div
                className="techcore-icon-circle"
                style={{ '--tech-color': item.color }}
              >
                {item.svg}
              </div>
              <span
                ref={(el) => (labelRefs.current[idx] = el)}
                className="techcore-icon-label"
              >
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

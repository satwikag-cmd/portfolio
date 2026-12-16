import { useEffect, useState } from 'react';

const STEPS = [
  { id: 'top', num: '01', label: 'Overview', darkBg: true },
  { id: 'journey', num: '02', label: 'What I Do', darkBg: true },
  { id: 'work', num: '03', label: 'Projects', darkBg: false },
  { id: 'tech-core', num: '04', label: 'Tech Core', darkBg: false },
  { id: 'about', num: '05', label: 'Philosophy', darkBg: false },
  { id: 'contact', num: '06', label: 'Contact', darkBg: true },
];

export default function RightStepRail({ onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateActive = () => {
      const scrollY = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (docH > 0 && scrollY >= docH - 120) {
        setActiveIndex(STEPS.length - 1);
        return;
      }

      const midpoint = window.innerHeight * 0.42;
      let current = 0;
      STEPS.forEach((step, idx) => {
        const el = document.getElementById(step.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midpoint) {
          current = idx;
        }
      });
      setActiveIndex(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  const isOnDark = STEPS[activeIndex]?.darkBg;

  return (
    <nav
      className={`classic-rail ${isOnDark ? 'is-on-dark' : ''}`}
      aria-label="Page sections"
    >
      {STEPS.map((step, idx) => {
        const isCurrent = idx === activeIndex;
        const isPassed = idx < activeIndex;

        return (
          <div key={step.id} className="classic-rail-item">
            <button
              type="button"
              className={`classic-rail-btn ${isCurrent ? 'is-current' : ''} ${
                isPassed ? 'is-passed' : ''
              }`}
              aria-current={isCurrent ? 'step' : undefined}
              aria-label={`${step.num} ${step.label}`}
              onClick={() => onNavigate(step.id === 'top' ? 0 : `#${step.id}`)}
            >
              <span className="classic-rail-label">{step.label}</span>
              <span className="classic-rail-num">{step.num}</span>
              <span className="classic-rail-dot" />
            </button>

            {idx < STEPS.length - 1 && (
              <span
                className={`classic-rail-line ${isPassed ? 'is-passed' : ''} ${
                  isCurrent ? 'is-live' : ''
                }`}
                aria-hidden="true"
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}

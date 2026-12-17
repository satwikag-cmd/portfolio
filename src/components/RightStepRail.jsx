import { useEffect, useState } from 'react';

const STEPS = [
  { id: 'top', num: '01', label: 'Overview', darkBg: true },
  { id: 'journey', num: '02', label: 'What I Do', darkBg: false },
  { id: 'tech-core', num: '03', label: 'Tech Core', darkBg: false },
  { id: 'work', num: '04', label: 'Projects', darkBg: false },
  { id: 'experience', num: '05', label: 'Experience', darkBg: false },
  { id: 'about', num: '06', label: 'Connect', darkBg: false },
  { id: 'contact', num: '07', label: 'Contact', darkBg: true },
];

export default function RightStepRail({ onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateActive = () => {
      const midpoint = window.innerHeight * 0.5;
      let current = 0;

      // Check which section actually sits behind the middle of the right rail
      const mainEl = document.querySelector('.page-curtain-main');
      if (mainEl) {
        const mainRect = mainEl.getBoundingClientRect();
        if (mainRect.bottom <= midpoint) {
          setActiveIndex(STEPS.length - 1);
          return;
        }
      }

      STEPS.forEach((step, idx) => {
        if (step.id === 'contact') return;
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

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { PROJECTS } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

export default function SelectedWork() {
  const sectionRef = useRef(null);
  const wheelRimRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState('challenge');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const updateWheel = (p) => {
      // Gentle dwell on the last project before unpinning
      const clampedP = Math.min(1, p / 0.86);
      const count = PROJECTS.length;
      const pos = clampedP * (count - 1);
      const radius = Math.min(window.innerHeight * 0.54, 420);
      const stepAngle = 0.62; // radians (~35.5 deg) between cabins

      setActiveIndex(Math.round(pos));
      setScrollPct(Math.round(clampedP * 100));

      if (wheelRimRef.current) {
        const deg = -pos * (stepAngle * (180 / Math.PI));
        wheelRimRef.current.style.transform = `translate3d(-50%, -50%, 0) rotate(${deg}deg)`;
      }

      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const delta = i - pos; // 0 = center, negative = upper rim, positive = lower rim
        const absD = Math.abs(delta);
        const theta = delta * stepAngle;

        // Side-view circular arc coordinates (center card at x=0, y=0)
        const x = (Math.cos(theta) - 1) * radius * 0.72;
        const y = Math.sin(theta) * radius;
        const scale = Math.max(0.62, 1 - absD * 0.22);
        const opacity = Math.max(0, 1 - absD * 0.56);
        const tiltX = -delta * 16;
        const tiltZ = delta * 7;
        const blur = Math.max(0, (absD - 0.15) * 2.2);

        el.style.transform = `translate3d(${x}px, ${y}px, 0) perspective(1000px) rotateX(${tiltX}deg) rotateZ(${tiltZ}deg) scale(${scale})`;
        el.style.opacity = String(opacity);
        el.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : 'none';
        el.style.zIndex = String(30 - Math.round(absD * 10));
        el.style.pointerEvents = absD < 0.55 ? 'auto' : 'none';
      });
    };

    updateWheel(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=240%',
        pin: true,
        scrub: 0.75,
        onUpdate: (self) => {
          updateWheel(self.progress);
        },
      });
    }, sectionRef);

    const onResize = () => updateWheel(scrollPct / 100);
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      ctx.revert();
    };
  }, []);

  const openProject = (project) => {
    setSelectedProject(project);
    setActiveTab('challenge');
  };

  const handleNextProject = () => {
    if (!selectedProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const next = PROJECTS[(idx + 1) % PROJECTS.length];
    setSelectedProject(next);
    setActiveTab('challenge');
  };

  const activeProject = PROJECTS[activeIndex] || PROJECTS[0];

  return (
    <section id="work" ref={sectionRef} className="wheel-section">
      {/* Subtle Side-View Giant Wheel Rim & Spokes */}
      <div className="wheel-bg-stage" aria-hidden="true">
        <svg
          ref={wheelRimRef}
          className="wheel-rim-svg"
          viewBox="0 0 800 800"
        >
          <circle
            cx="400"
            cy="400"
            r="340"
            fill="none"
            stroke="rgba(20, 19, 18, 0.1)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
          <circle
            cx="400"
            cy="400"
            r="250"
            fill="none"
            stroke="rgba(255, 77, 28, 0.14)"
            strokeWidth="1"
          />
          {Array.from({ length: 12 }).map((_, idx) => {
            const angle = (idx * 30 * Math.PI) / 180;
            const x2 = 400 + Math.cos(angle) * 340;
            const y2 = 400 + Math.sin(angle) * 340;
            return (
              <line
                key={idx}
                x1="400"
                y1="400"
                x2={x2}
                y2={y2}
                stroke="rgba(20, 19, 18, 0.06)"
                strokeWidth="1"
              />
            );
          })}
        </svg>
      </div>

      <div className="wheel-layout">
        {/* Left Editorial Column */}
        <div className="wheel-left-col">
          <h2 className="projects-main-title">
            Projects built to <em>scale</em> under pressure.
          </h2>

          <div className="wheel-active-meta">
            <span className="wheel-counter">
              {activeProject.index} · {activeProject.category}
            </span>
            <p className="wheel-hint">
              Scroll to rotate the wheel · Click centered project to inspect
            </p>
            <div className="wheel-progress-bar">
              <div
                className="wheel-progress-fill"
                style={{ width: `${scrollPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right Side-View Giant Wheel Cards */}
        <div className="wheel-arc-col">
          {PROJECTS.map((project, i) => (
            <button
              key={project.id}
              ref={(el) => (cardRefs.current[i] = el)}
              type="button"
              className={`wheel-card ${i === activeIndex ? 'is-focused' : ''}`}
              data-cursor="view"
              onClick={() => openProject(project)}
            >
              <div
                className="wheel-card-visual"
                style={{ background: project.gradient }}
              >
                <div className="project-slide-top">
                  <span className="project-slide-num">
                    {project.index.split(' ')[0]}
                  </span>
                  <span className="project-slide-year">{project.year}</span>
                </div>

                <div className="project-slide-preview">
                  <div className="ps-node-row" aria-hidden="true">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span key={tech} className="ps-node">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project-slide-big-title">{project.title}</div>
                </div>
              </div>

              <div className="project-slide-footer">
                <div>
                  <span className="project-slide-cat">{project.category}</span>
                  <p className="project-slide-summary">{project.summary}</p>
                </div>
                <span className="project-slide-arrow" aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full-Height Split-Screen Case Study Drawer */}
      {selectedProject && (
        <div
          className="cs-drawer-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
        >
          <div
            className="cs-drawer-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="cs-drawer-left"
              style={{ background: selectedProject.gradient }}
            >
              <div className="cs-drawer-left-top">
                <span className="cs-drawer-index">
                  {selectedProject.index} · {selectedProject.year}
                </span>
                <span className="cs-drawer-cat">{selectedProject.category}</span>
              </div>

              <div>
                <h3 className="cs-drawer-title">{selectedProject.title}</h3>
                <p className="cs-drawer-lead">{selectedProject.summary}</p>
              </div>

              <div className="cs-drawer-stack">
                {selectedProject.stack.map((tech) => (
                  <span key={tech} className="cs-stack-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="cs-drawer-right">
              <div className="cs-drawer-right-head">
                <div className="cs-tabs" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'challenge'}
                    className={`cs-tab-btn ${
                      activeTab === 'challenge' ? 'is-active' : ''
                    }`}
                    onClick={() => setActiveTab('challenge')}
                  >
                    01 Challenge
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'architecture'}
                    className={`cs-tab-btn ${
                      activeTab === 'architecture' ? 'is-active' : ''
                    }`}
                    onClick={() => setActiveTab('architecture')}
                  >
                    02 System Flow
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'outcome'}
                    className={`cs-tab-btn ${
                      activeTab === 'outcome' ? 'is-active' : ''
                    }`}
                    onClick={() => setActiveTab('outcome')}
                  >
                    03 Outcome
                  </button>
                </div>

                <button
                  type="button"
                  className="cs-close-btn"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="cs-drawer-body">
                {activeTab === 'challenge' && (
                  <div className="cs-tab-content">
                    <span className="cs-content-label">THE BOTTLENECK</span>
                    <p className="cs-content-text">{selectedProject.challenge}</p>
                  </div>
                )}

                {activeTab === 'architecture' && (
                  <div className="cs-tab-content">
                    <span className="cs-content-label">ARCHITECTURE PIPELINE</span>
                    <div className="cs-flow-diagram">
                      {selectedProject.stack.map((node, idx) => (
                        <div key={node} className="cs-flow-step">
                          <span className="cs-flow-num">0{idx + 1}</span>
                          <span className="cs-flow-name">{node}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'outcome' && (
                  <div className="cs-tab-content">
                    <span className="cs-content-label">MEASURED IMPACT</span>
                    <p className="cs-content-text">{selectedProject.outcome}</p>
                  </div>
                )}
              </div>

              <div className="cs-drawer-foot">
                <span className="cs-foot-note">{selectedProject.pages}</span>
                <button
                  type="button"
                  className="cs-next-btn"
                  onClick={handleNextProject}
                >
                  Next Project <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCES = [
  {
    index: '01 / 02',
    badge: 'INTERNSHIP',
    role: 'Backend Developer Intern',
    company: 'Company Name · Internship',
    duration: 'Internship · Core Engineering',
    summary:
      'Built and maintained RESTful backend endpoints, optimized database queries, and shipped production bug fixes alongside senior engineers.',
    highlights: [
      'REST APIs & Schema Design',
      'Query Optimization',
      'Production Debugging & Tests',
    ],
    visualTheme: 'dark',
    visualTitle: '01 · Foundation',
    visualSub: 'APIs, Data Models & Production Discipline',
  },
  {
    index: '02 / 02',
    badge: '6M INTERN → FULL-TIME',
    role: 'Backend Engineer',
    company: 'Company Name · Converted Full-Time',
    duration: '6-Month Internship → Full-Time Role',
    summary:
      'Completed a 6-month backend internship and converted to full-time—owning distributed services, async pipelines, caching layers, and zero-downtime releases.',
    highlights: [
      'Converted Full-Time in 6 Months',
      'Async Queues & Redis Caching',
      'End-to-End Service Ownership',
    ],
    visualTheme: 'amber',
    visualTitle: '02 · Ownership',
    visualSub: '6-Month Internship Converted to Full-Time',
  },
];

export default function ExperienceSection() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Subtle Ashish-style scale-down on Card 01 as Card 02 overlaps over it
      if (cardRefs.current[0] && cardRefs.current[1]) {
        gsap.to(cardRefs.current[0], {
          scale: 0.95,
          opacity: 0.72,
          ease: 'none',
          scrollTrigger: {
            trigger: cardRefs.current[1],
            start: 'top 85%',
            end: 'top 20%',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="exp-section">
      <div className="exp-header">
        <span className="exp-kicker">EXPERIENCE</span>
        <h2 className="exp-heading">
          Where I’ve <em>shipped</em> real systems.
        </h2>
      </div>

      <div className="exp-stack-wrap">
        {EXPERIENCES.map((exp, idx) => (
          <article
            key={exp.index}
            ref={(el) => (cardRefs.current[idx] = el)}
            className="exp-sticky-card"
            style={{
              top: `calc(4.5rem + ${idx * 1.35}rem)`,
              zIndex: idx + 1,
            }}
          >
            <div className="exp-card-left">
              <div className="exp-card-meta">
                <span>{exp.index}</span>
                <span>{exp.badge}</span>
              </div>

              <div>
                <h3 className="exp-card-role">{exp.role}</h3>
                <p className="exp-card-company">{exp.company}</p>
                <p className="exp-card-summary">{exp.summary}</p>
              </div>

              <div className="exp-card-tags">
                {exp.highlights.map((item) => (
                  <span key={item} className="exp-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className={`exp-card-visual is-${exp.visualTheme}`}>
              <span className="exp-visual-duration">{exp.duration}</span>
              <div>
                <div className="exp-visual-title">{exp.visualTitle}</div>
                <div className="exp-visual-sub">{exp.visualSub}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

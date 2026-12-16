import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CapabilitiesAndAbout() {
  const aboutRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={aboutRef}
      className="section-shell section-seamless"
    >
      <div className="about-grid">
        <div className="about-reveal">
          <span className="section-index">Engineering Philosophy</span>
          <h2 className="section-title">
            Latency is a <em>UX</em> problem.
          </h2>
        </div>

        <div className="about-reveal">
          <p style={{ fontSize: '1.15rem', lineHeight: 1.65, color: 'var(--ink)' }}>
            I’m <strong>Harsha</strong>—a backend developer who cares as much
            about the <em>feel</em> of a product as the distributed systems
            powering it underneath.
          </p>
          <p style={{ marginTop: '1rem', color: 'var(--ink-muted)', lineHeight: 1.65 }}>
            Clean schemas, idempotent APIs, predictable queues, and
            zero-downtime deploys aren’t just infrastructure hygiene—they’re
            what make every interaction feel instant and trustworthy.
          </p>

          <div className="about-stat-grid">
            <div className="about-stat-card">
              <div className="about-stat-val">99.98%</div>
              <div className="about-stat-label">Target Service Uptime</div>
            </div>
            <div className="about-stat-card">
              <div className="about-stat-val">&lt;15ms</div>
              <div className="about-stat-label">Core API p95 Latency</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

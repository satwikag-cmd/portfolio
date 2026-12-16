import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileText, Github, Linkedin, Mail, Printer, X } from 'lucide-react';
import CinematicIntro from './components/CinematicIntro';
import ScrollDataJourney from './components/ScrollDataJourney';
import SelectedWork from './components/SelectedWork';
import TechCore from './components/TechCore';
import CapabilitiesAndAbout from './components/CapabilitiesAndAbout';
import CurtainFooter from './components/CurtainFooter';
import CustomCursor from './components/CustomCursor';
import RightStepRail from './components/RightStepRail';

gsap.registerPlugin(ScrollTrigger);

const FLOW_NODES = [
  { id: 'EDGE', detail: 'Zero-Trust Auth · Rate Limit' },
  { id: 'QUEUE', detail: 'Idempotent Workers · Kafka' },
  { id: 'DB', detail: 'PostgreSQL · Hot Redis Cache' },
];

function KineticWord({ text, className }) {
  return (
    <span className={`poster-word ${className || ''}`} aria-label={text}>
      {text.split('').map((char, idx) => (
        <span key={idx} className="poster-char" data-kinetic-char>
          {char}
        </span>
      ))}
    </span>
  );
}

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [pulseWave, setPulseWave] = useState(0);
  const lenisRef = useRef(null);
  const heroRef = useRef(null);

  // Cursor-reactive physics across the whole Home Page (spotlight, depth parallax, magnetic letters)
  useEffect(() => {
    if (!introDone) return;
    const hero = heroRef.current;
    if (!hero) return;

    const chars = Array.from(hero.querySelectorAll('[data-kinetic-char]'));
    const bgImg = hero.querySelector('.poster-bg-img');
    const roleLeft = hero.querySelector('.poster-role-left');
    const flowBridge = hero.querySelector('.poster-flow-bridge');
    const spotlight = hero.querySelector('.poster-cursor-glow');

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.5;
    let curX = targetX;
    let curY = targetY;
    let hasMoved = false;
    let rafId = 0;

    const onMove = (e) => {
      hasMoved = true;
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const onLeave = () => {
      hasMoved = false;
      targetX = window.innerWidth * 0.5;
      targetY = window.innerHeight * 0.5;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;

      const nx = (curX / window.innerWidth - 0.5) * 2; // -1 to 1
      const ny = (curY / window.innerHeight - 0.5) * 2; // -1 to 1

      if (spotlight) {
        spotlight.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
        spotlight.style.opacity = hasMoved ? '1' : '0.45';
      }

      // Subtle foreground/background parallax
      if (bgImg) {
        bgImg.style.transform = `scale(1.04) translate3d(${-nx * 14}px, ${-ny * 10}px, 0)`;
      }
      if (roleLeft) {
        roleLeft.style.transform = `translate3d(${nx * 10}px, ${ny * 8}px, 0)`;
      }
      if (flowBridge) {
        flowBridge.style.transform = `translate3d(${nx * 8}px, ${ny * 6}px, 0)`;
      }

      // Proximity-aware magnetic wave across every letter
      const radius = 190;
      chars.forEach((ch) => {
        const rect = ch.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = curX - cx;
        const dy = curY - cy;
        const dist = Math.hypot(dx, dy);

        if (hasMoved && dist < radius) {
          const power = Math.pow(1 - dist / radius, 1.5);
          const lift = -power * 20;
          const pullX = (dx / radius) * power * 14;
          const tilt = (dx / radius) * power * -8;
          const scaleY = 1 + power * 0.18;
          const scaleX = 1 - power * 0.06;
          ch.style.transform = `translate3d(${pullX}px, ${lift}px, 0) rotate(${tilt}deg) scale(${scaleX}, ${scaleY})`;
          ch.style.color = power > 0.38 ? '#fff6ee' : '#ffc299';
        } else {
          ch.style.transform = 'translate3d(0, 0, 0) rotate(0deg) scale(1, 1)';
          ch.style.color = '#ffc299';
        }
      });

      rafId = requestAnimationFrame(tick);
    };

    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, [introDone]);

  useEffect(() => {
    if (!introDone) {
      document.body.classList.add('intro-locked');
      return;
    }
    document.body.classList.remove('intro-locked');

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // On-load kinetic letter entrance + packet-triggered Systems shimmer + scroll choreography
    const ctx = gsap.context(() => {
      gsap.from('.poster-word-left .poster-char', {
        y: 36,
        opacity: 0,
        duration: 0.65,
        stagger: 0.045,
        ease: 'power3.out',
      });

      gsap.from('.poster-word-right .poster-char', {
        y: 36,
        opacity: 0,
        duration: 0.65,
        stagger: 0.045,
        delay: 0.28,
        ease: 'power3.out',
      });

      gsap.to('.poster-bg-img', {
        scale: 1.12,
        yPercent: 8,
        scrollTrigger: {
          trigger: '.poster-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.poster-word-left', {
        xPercent: -14,
        opacity: 0.25,
        scrollTrigger: {
          trigger: '.poster-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.poster-word-right', {
        xPercent: 14,
        opacity: 0.25,
        scrollTrigger: {
          trigger: '.poster-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.poster-core-slot', {
        scale: 1.12,
        yPercent: -12,
        scrollTrigger: {
          trigger: '.poster-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [introDone]);

  const scrollToTarget = (target) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.25 });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <CustomCursor />

      {!introDone && <CinematicIntro onComplete={() => setIntroDone(true)} />}

      {/* Top-Left Individual Social Icons */}
      <header className="top-nav">
        <div className="top-icon-list">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="top-icon-btn"
            aria-label="GitHub"
            title="GitHub"
          >
            <Github size={16} strokeWidth={1.75} />
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="top-icon-btn"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <Linkedin size={16} strokeWidth={1.75} />
          </a>
          <a
            href="mailto:hello@harsha.dev"
            className="top-icon-btn"
            aria-label="Gmail"
            title="Gmail"
          >
            <Mail size={16} strokeWidth={1.75} />
          </a>
          <a
            href="https://leetcode.com"
            target="_blank"
            rel="noreferrer"
            className="top-icon-btn"
            aria-label="LeetCode"
            title="LeetCode"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M13.5 4.5 7 11l6.5 6.5" />
              <path d="M10.5 7.5 14.5 3.5a2.1 2.1 0 0 1 3 3l-1 1" />
              <path d="M12.5 14h6" />
            </svg>
          </a>
        </div>

        <button
          type="button"
          className="top-resume-btn"
          onClick={() => setResumeOpen(true)}
        >
          <FileText size={15} strokeWidth={1.75} />
          <span>Resume</span>
        </button>
      </header>

      <RightStepRail onNavigate={scrollToTarget} />

      <main id="top" className="page-curtain-main">
        {/* Full-Bleed Atmospheric Poster Hero */}
        <section ref={heroRef} className="poster-hero">
          <img
            src="/hero-studio.jpg"
            alt="Harsha working in a warm-lit backend engineering studio"
            className="poster-bg-img"
          />
          <div className="poster-scrim" aria-hidden="true" />
          <div className="poster-cursor-glow" aria-hidden="true" />
          <div className="poster-vignette" aria-hidden="true" />

          {/* Left-Mid Editorial Role Label */}
          <div className="poster-role-left">
            <span>Backend &amp;</span>
            <span>Systems Architect</span>
          </div>

          {/* Bottom-Third Edge-to-Edge Kinetic Lockup */}
          <div className="poster-bottom-stage">
            <div className="poster-lockup">
              <KineticWord text="Harsha" className="poster-word-left" />

              <div
                className="poster-flow-bridge"
                onClick={() => scrollToTarget('#journey')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') scrollToTarget('#journey');
                }}
                aria-label="Inspect live backend architecture flow"
              >
                <div className="ptc-hint-float" aria-live="polite">
                  {hoveredNode ? hoveredNode.detail : '\u00A0'}
                </div>

                <div className="ptc-pipeline">
                  {FLOW_NODES.map((node, idx) => (
                    <span key={node.id} className="ptc-segment-wrap">
                      <span
                        className={`ptc-node ${
                          hoveredNode?.id === node.id ? 'is-active' : ''
                        }`}
                        data-cursor="view"
                        onMouseEnter={() => {
                          setHoveredNode(node);
                          setPulseWave((w) => w + 1);
                        }}
                        onMouseLeave={() => setHoveredNode(null)}
                      >
                        {node.id}
                      </span>
                      {idx < FLOW_NODES.length - 1 && (
                        <span key={`${idx}-${pulseWave}`} className="ptc-wire" />
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <KineticWord text="Systems" className="poster-word-right" />
            </div>
          </div>
        </section>

        <ScrollDataJourney />
        <SelectedWork />
        <TechCore />
        <CapabilitiesAndAbout />
      </main>

      <CurtainFooter
        onScrollTop={() => {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { duration: 1.4 });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
      />

      {resumeOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setResumeOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Harsha Resume"
        >
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.25rem',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-muted)',
                }}
              >
                Curriculum Vitae · Harsha
              </span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-secondary"
                  style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}
                >
                  <Printer size={14} /> Print / PDF
                </button>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  aria-label="Close resume"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <h2 style={{ fontSize: '1.85rem', fontWeight: 800, letterSpacing: '-0.03em' }}>
              Harsha — Backend &amp; Distributed Systems Engineer
            </h2>
            <p style={{ marginTop: '0.5rem', color: 'var(--ink-muted)' }}>
              Focused on high-throughput APIs, event-driven architectures, caching
              topologies, and resilient cloud infrastructure.
            </p>
            <p
              style={{
                marginTop: '1.25rem',
                padding: '0.9rem 1rem',
                borderRadius: 12,
                background: 'var(--bg-warm)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
              }}
            >
              Placeholder CV view — drop your real resume PDF into public/resume.pdf anytime to link directly.
            </p>
          </div>
        </div>
      )}
    </>
  );
}

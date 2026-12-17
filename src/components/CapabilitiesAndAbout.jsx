import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const LOOSE_SPHERES = [
  { size: 78, left: '51%', startY: -460, floorY: -12, rollX: -24, rot: -45, variant: 'flame' },
  { size: 46, left: '59%', startY: -540, floorY: -34, rollX: 18, rot: 65, variant: 'dark' },
  { size: 96, left: '64%', startY: -420, floorY: -4, rollX: -14, rot: 28, variant: 'cream' },
  { size: 36, left: '72%', startY: -590, floorY: -26, rollX: 28, rot: -75, variant: 'cobalt' },
  { size: 64, left: '76%', startY: -480, floorY: -8, rollX: -20, rot: 48, variant: 'dark' },
  { size: 48, left: '82%', startY: -530, floorY: -38, rollX: 22, rot: -35, variant: 'flame' },
  { size: 70, left: '87%', startY: -445, floorY: -14, rollX: -16, rot: 40, variant: 'cream' },
  { size: 32, left: '55%', startY: -610, floorY: -46, rollX: 32, rot: -55, variant: 'dark' },
];

// Subtle synthesized rubber/wood floor tap via Web Audio (fires only if user has interacted)
function playSoftTap(size) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!window.__hvAudioCtx) {
      window.__hvAudioCtx = new AudioCtx();
    }
    const ctx = window.__hvAudioCtx;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    if (ctx.state !== 'running') return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const freq = Math.max(95, 240 - size * 1.4);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.45, ctx.currentTime + 0.09);

    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.11);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
  } catch {
    // Ignore audio restrictions silently
  }
}

export default function CapabilitiesAndAbout() {
  const sectionRef = useRef(null);
  const sphereRefs = useRef([]);
  const rippleRefs = useRef([]);
  const landedFlags = useRef(LOOSE_SPHERES.map(() => false));

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const applyDrop = (p) => {
      LOOSE_SPHERES.forEach((s, idx) => {
        const el = sphereRefs.current[idx];
        const rip = rippleRefs.current[idx];
        if (!el) return;

        const stagger = idx * 0.04;
        const localP = Math.min(1, Math.max(0, (p - stagger) / (1 - stagger * 0.75)));

        // Heavy gravity drop -> hard double-bounce -> scattered roll across the floor
        let y = s.floorY;
        let sx = 1;
        let sy = 1;
        let rollProgress = 0;

        if (localP < 0.66) {
          const t = localP / 0.66;
          const fall = t * t * t; // heavy accelerating gravity
          y = s.startY + (s.floorY - s.startY) * fall;
        } else if (localP < 0.86) {
          // Primary heavy bounce off the floor
          const bt = (localP - 0.66) / 0.2;
          const bounceH = Math.sin(bt * Math.PI) * (s.size * 0.48);
          y = s.floorY - bounceH;
          rollProgress = bt * 0.65;
          if (bt < 0.26) {
            const sq = Math.sin((bt / 0.26) * Math.PI);
            sx = 1 + sq * 0.22;
            sy = 1 - sq * 0.22;
          }
        } else {
          // Secondary smaller bounce + settle
          const bt2 = (localP - 0.86) / 0.14;
          const bounceH2 = Math.sin(bt2 * Math.PI) * (s.size * 0.16);
          y = s.floorY - bounceH2;
          rollProgress = 0.65 + bt2 * 0.35;
        }

        // Trigger floor impact ripple + soft tap once per landing
        if (localP >= 0.66 && !landedFlags.current[idx]) {
          landedFlags.current[idx] = true;
          playSoftTap(s.size);
        } else if (localP < 0.55) {
          landedFlags.current[idx] = false;
        }

        if (rip) {
          if (localP >= 0.66) {
            const rt = Math.min(1, (localP - 0.66) / 0.28);
            rip.style.opacity = String((1 - rt) * 0.85);
            rip.style.transform = `translate3d(${s.rollX * 0.2}px, ${s.floorY}px, 0) translateX(-50%) scale(${0.6 + rt * 2.2})`;
          } else {
            rip.style.opacity = '0';
          }
        }

        const x = s.rollX * rollProgress;
        const rot = s.rot * localP;

        el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg) scale(${sx}, ${sy})`;
      });
    };

    applyDrop(0);

    const ctx = gsap.context(() => {
      gsap.from('.cta-open-anim', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      });

      ScrollTrigger.create({
        trigger: section,
        start: 'top 85%',
        end: 'bottom 35%',
        scrub: 0.85,
        onUpdate: (self) => {
          applyDrop(self.progress);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="cta-open-section">
      <div className="cta-open-grid">
        {/* Left: Open Editorial Typography directly on Cream */}
        <div className="cta-open-left">
          <h2 className="cta-open-title cta-open-anim">
            Your next system
            <br />
            starts with <em>one</em>
            <br />
            <em>short email.</em>
          </h2>

          <div className="cta-open-actions cta-open-anim">
            <a
              href="mailto:hello@harsha.dev"
              className="cta-write-btn"
              data-cursor="view"
            >
              <span>Write to me</span>
              <span className="cta-write-circle" aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            </a>

            <div className="cta-open-avail">
              <span className="cta-avail-line">
                <span className="footer-green-dot" />
                Available for Backend &amp; Systems Roles
              </span>
              <span className="cta-open-email">hello@harsha.dev</span>
            </div>
          </div>
        </div>
      </div>

      {/* Loose 3D Spheres anchored to the TRUE bottom floor of the section */}
      <div className="cta-floor-layer" aria-hidden="true">
        {LOOSE_SPHERES.map((s, idx) => (
          <div key={idx} style={{ position: 'absolute', bottom: 0, left: s.left }}>
            <div
              ref={(el) => (rippleRefs.current[idx] = el)}
              className="floor-impact-ripple"
              style={{ width: `${s.size}px` }}
            />
            <div
              ref={(el) => (sphereRefs.current[idx] = el)}
              className={`loose-sphere loose-sphere-${s.variant}`}
              style={{
                width: `${s.size}px`,
                height: `${s.size}px`,
                bottom: 0,
                left: 0,
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

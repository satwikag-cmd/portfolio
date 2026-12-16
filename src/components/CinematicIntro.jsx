import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const STATUS_STAGES = [
  { at: 0, label: 'INIT // KERNEL' },
  { at: 28, label: 'LINK // DISTRIBUTED MESH' },
  { at: 64, label: 'SYNC // LOW-LATENCY CORE' },
  { at: 95, label: 'READY // 200 OK' },
];

export default function CinematicIntro({ onComplete }) {
  const overlayRef = useRef(null);
  const spotlightRef = useRef(null);
  const hRef = useRef(null);
  const vRef = useRef(null);
  const shockwaveHRef = useRef(null);
  const shockwaveVRef = useRef(null);
  const lettersGroupRef = useRef(null);
  const loaderWrapRef = useRef(null);
  const progressBarRef = useRef(null);
  const curtainEdgeRef = useRef(null);
  const curtainRef = useRef(null);
  const greetingRef = useRef(null);
  const taglineRef = useRef(null);
  const subnoteRef = useRef(null);

  const [percent, setPercent] = useState(0);
  const [statusLabel, setStatusLabel] = useState(STATUS_STAGES[0].label);
  const completedRef = useRef(false);

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    gsap.to(overlayRef.current, {
      yPercent: -100,
      duration: 0.9,
      ease: 'power4.inOut',
      onComplete: () => {
        onComplete?.();
      },
    });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      const counter = { val: 0 };

      gsap.set([hRef.current, vRef.current], {
        opacity: 0,
        scale: 3.1,
        z: 180,
        rotationX: 28,
        filter: 'blur(18px)',
      });
      gsap.set([shockwaveHRef.current, shockwaveVRef.current], {
        scale: 0.2,
        opacity: 0,
      });
      gsap.set(spotlightRef.current, { opacity: 0, scale: 0.6 });
      gsap.set(loaderWrapRef.current, { opacity: 0, y: 20 });
      gsap.set(curtainEdgeRef.current, { y: '100%' });
      gsap.set(curtainRef.current, { y: '100%' });
      gsap.set([greetingRef.current, taglineRef.current], {
        yPercent: 115,
        opacity: 0,
        filter: 'blur(8px)',
      });
      gsap.set(subnoteRef.current, { opacity: 0, y: 10 });

      // 0. Spotlight breathes in
      tl.to(spotlightRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.55,
        ease: 'power2.out',
      })
        // 1. H slams onto the screen with heavy kinetic impact
        .to(
          hRef.current,
          {
            opacity: 1,
            scale: 1,
            z: 0,
            rotationX: 0,
            filter: 'blur(0px)',
            duration: 0.52,
            ease: 'expo.out',
          },
          '-=0.3'
        )
        .fromTo(
          shockwaveHRef.current,
          { scale: 0.3, opacity: 0.85 },
          { scale: 2.3, opacity: 0, duration: 0.55, ease: 'power3.out' },
          '-=0.38'
        )
        .to(
          lettersGroupRef.current,
          {
            x: -7,
            y: 4,
            duration: 0.04,
            yoyo: true,
            repeat: 3,
            ease: 'none',
          },
          '-=0.45'
        )
        // 2. V slams beside H with sharp momentum
        .to(
          vRef.current,
          {
            opacity: 1,
            scale: 1,
            z: 0,
            rotationX: 0,
            filter: 'blur(0px)',
            duration: 0.5,
            ease: 'expo.out',
          },
          '-=0.18'
        )
        .fromTo(
          shockwaveVRef.current,
          { scale: 0.3, opacity: 0.85 },
          { scale: 2.4, opacity: 0, duration: 0.55, ease: 'power3.out' },
          '-=0.36'
        )
        .to(
          lettersGroupRef.current,
          {
            x: 5,
            y: -3,
            duration: 0.04,
            yoyo: true,
            repeat: 2,
            ease: 'none',
          },
          '-=0.44'
        )
        // 3. HV settles slightly upward to frame the 1-100% loader
        .to(lettersGroupRef.current, {
          x: 0,
          y: -18,
          scale: 0.86,
          duration: 0.5,
          ease: 'power3.inOut',
        })
        .to(
          loaderWrapRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            ease: 'power2.out',
          },
          '-=0.3'
        )
        // 4. 1-100% counter + status telemetry
        .to(counter, {
          val: 100,
          duration: 1.45,
          ease: 'power2.inOut',
          onUpdate: () => {
            const rounded = Math.round(counter.val);
            setPercent(rounded);
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${counter.val / 100})`;
            }
            const stage = [...STATUS_STAGES]
              .reverse()
              .find((s) => rounded >= s.at);
            if (stage) setStatusLabel(stage.label);
          },
        })
        // 5. Two-layer bottom-to-top curtain wipe (flame leading edge + dark stage)
        .to(curtainEdgeRef.current, {
          y: '0%',
          duration: 0.72,
          ease: 'power4.inOut',
        })
        .to(
          curtainRef.current,
          {
            y: '0%',
            duration: 0.82,
            ease: 'power4.inOut',
          },
          '-=0.62'
        )
        // 6. Reveal "Harsha," and "The experience begins."
        .to(
          greetingRef.current,
          {
            yPercent: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.65,
            ease: 'power3.out',
          },
          '-=0.32'
        )
        .to(
          taglineRef.current,
          {
            yPercent: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.72,
            ease: 'power3.out',
          },
          '-=0.45'
        )
        .to(
          subnoteRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: 'power2.out',
          },
          '-=0.35'
        )
        .to({}, { duration: 0.9 })
        .add(() => finishIntro());
    }, overlayRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={overlayRef} className="intro-overlay" aria-label="Cinematic intro">
      <div className="intro-grain" aria-hidden="true" />
      <div ref={spotlightRef} className="intro-spotlight" aria-hidden="true" />

      <div ref={lettersGroupRef} className="intro-hv-stage">
        <div className="intro-letters" style={{ perspective: '900px' }}>
          <span className="intro-letter-slot">
            <span ref={shockwaveHRef} className="intro-shockwave" aria-hidden="true" />
            <span ref={hRef} className="intro-letter">
              H
            </span>
          </span>
          <span className="intro-letter-slot">
            <span ref={shockwaveVRef} className="intro-shockwave" aria-hidden="true" />
            <span ref={vRef} className="intro-letter intro-letter-v">
              V
            </span>
          </span>
        </div>

        <div ref={loaderWrapRef} className="intro-loader-wrap">
          <div className="intro-counter-row">
            <span>Loading</span>
            <span className="intro-counter-num">
              {String(percent).padStart(2, '0')}%
            </span>
          </div>
          <div className="intro-progress-track">
            <div ref={progressBarRef} className="intro-progress-bar" />
          </div>
        </div>
      </div>

      {/* Leading amber-flame edge + main bottom-to-top curtain */}
      <div ref={curtainEdgeRef} className="intro-curtain-edge" aria-hidden="true" />
      <div ref={curtainRef} className="intro-curtain">
        <div className="intro-curtain-content">
          <span className="line-mask">
            <span ref={greetingRef} className="line-mask-inner intro-greeting">
              Harsha,
            </span>
          </span>
          <span className="line-mask">
            <span ref={taglineRef} className="line-mask-inner intro-tagline">
              The experience begins.
            </span>
          </span>
          <p ref={subnoteRef} className="intro-subnote">
            BACKEND SYSTEMS · ARCHITECTURE · HIGH-SCALE ENGINEERING
          </p>
        </div>
      </div>
    </div>
  );
}

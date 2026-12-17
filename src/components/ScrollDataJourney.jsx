import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CAPABILITY_STEPS = [
  {
    step: '01',
    tag: 'APIs & Gateways',
    lead: 'I architect',
    highlight: 'High-Throughput APIs',
    tail: 'running under',
    metric: '< 12ms',
    metricLabel: 'p95 latency',
    summary: 'Sub-15ms REST, GraphQL & gRPC services with zero-trust edge auth.',
    stack: 'NODE.JS / GO / GRPC / ZERO-TRUST AUTH',
  },
  {
    step: '02',
    tag: 'Async & Queues',
    lead: 'I engineer',
    highlight: 'Event-Driven Pipelines',
    tail: 'handling',
    metric: '48k/s',
    metricLabel: 'msg throughput',
    summary: 'Idempotent worker queues with smart retries and dead-letter safety.',
    stack: 'KAFKA / BULLMQ / WORKERS / IDEMPOTENCY',
  },
  {
    step: '03',
    tag: 'Data & Caching',
    lead: 'I scale',
    highlight: 'Databases & Hot Caches',
    tail: 'sustaining',
    metric: '99.4%',
    metricLabel: 'cache hit ratio',
    summary: 'Indexed PostgreSQL schemas and multi-tier Redis clusters under spike.',
    stack: 'POSTGRESQL / REDIS / READ REPLICAS / SHARDING',
  },
  {
    step: '04',
    tag: 'Cloud & SLA',
    lead: 'I ship',
    highlight: 'Zero-Downtime Systems',
    tail: 'delivering',
    metric: '99.98%',
    metricLabel: 'production SLA',
    summary: 'Containerized rollouts and OpenTelemetry tracing built for 24/7 scale.',
    stack: 'DOCKER / KUBERNETES / OPENTELEMETRY / CI-CD',
  },
];

const NODES = [
  { x: 180, y: 210, label: '01 EDGE' },
  { x: 1220, y: 230, label: '02 QUEUE' },
  { x: 1180, y: 690, label: '03 CACHE' },
  { x: 220, y: 670, label: '04 CLOUD' },
];

export default function ScrollDataJourney() {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const svgRef = useRef(null);
  const activePathRef = useRef(null);
  const stageRefs = useRef([]);
  const [activeStage, setActiveStage] = useState(0);
  const [progress, setProgress] = useState(0);

  const cursorState = useRef({ nx: 0, ny: 0 });

  useEffect(() => {
    const section = wrapRef.current;
    if (!section) return;

    let rafId = 0;
    let curNx = 0;
    let curNy = 0;

    const onMove = (e) => {
      cursorState.current.nx = (e.clientX / window.innerWidth - 0.5) * 2;
      cursorState.current.ny = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      curNx += (cursorState.current.nx - curNx) * 0.08;
      curNy += (cursorState.current.ny - curNy) * 0.08;

      if (svgRef.current) {
        svgRef.current.style.transform = `translate3d(${curNx * 16}px, ${
          curNy * 12
        }px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    section.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    const updateStagesFromProgress = (p) => {
      const count = CAPABILITY_STEPS.length;
      const pos = p * (count - 1);

      stageRefs.current.forEach((el, i) => {
        if (!el) return;
        const delta = i - pos;
        const absD = Math.abs(delta);
        // Crisp handoff: outgoing stage fades out completely before incoming stage centers (no overlap, no blur)
        const opacity = Math.max(0, 1 - absD * 2.15);
        const y = delta * 135;
        const scale = 1 - Math.min(absD, 1) * 0.05;

        el.style.opacity = String(opacity);
        el.style.transform = `translate3d(0, ${y}px, 0) scale(${scale})`;
        el.style.pointerEvents = absD < 0.45 ? 'auto' : 'none';
      });

      if (activePathRef.current) {
        const len = activePathRef.current.getTotalLength?.() || 3200;
        activePathRef.current.style.strokeDasharray = `${len}`;
        activePathRef.current.style.strokeDashoffset = `${len * (1 - p)}`;
      }
    };

    updateStagesFromProgress(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=165%',
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          setActiveStage(Math.round(p * (CAPABILITY_STEPS.length - 1)));
          updateStagesFromProgress(p);

          if (trackRef.current) {
            trackRef.current.style.transform = `translate3d(0, 0, ${
              p * 160
            }px) rotateX(64deg)`;
          }
        },
      });
    }, wrapRef);

    return () => {
      cancelAnimationFrame(rafId);
      section.removeEventListener('pointermove', onMove);
      ctx.revert();
    };
  }, []);

  const stage = CAPABILITY_STEPS[activeStage];

  return (
    <section id="journey" ref={wrapRef} className="journey-section">
      {/* Subtle warm perspective floor */}
      <div className="journey-perspective" aria-hidden="true">
        <div ref={trackRef} className="journey-grid-plane" />
      </div>

      {/* Architectural System Node Constellation (Reacting to scroll + cursor) */}
      <svg
        ref={svgRef}
        className="journey-constellation"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M 180 210 C 520 120, 880 140, 1220 230 C 1320 420, 1290 560, 1180 690 C 860 770, 520 750, 220 670"
          fill="none"
          stroke="rgba(20, 19, 18, 0.12)"
          strokeWidth="1.25"
          strokeDasharray="6 8"
        />
        <path
          ref={activePathRef}
          d="M 180 210 C 520 120, 880 140, 1220 230 C 1320 420, 1290 560, 1180 690 C 860 770, 520 750, 220 670"
          fill="none"
          stroke="url(#signalGrad)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="signalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff4d1c" />
            <stop offset="50%" stopColor="#ffc299" />
            <stop offset="100%" stopColor="#2e5bff" />
          </linearGradient>
        </defs>

        {NODES.map((n, i) => {
          const isReached = i <= activeStage;
          const isCurrent = i === activeStage;
          return (
            <g key={n.label}>
              {isCurrent && (
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="18"
                  fill="none"
                  stroke="rgba(255, 77, 28, 0.55)"
                  strokeWidth="1.2"
                />
              )}
              <circle
                cx={n.x}
                cy={n.y}
                r={isCurrent ? 6.5 : 4.5}
                fill={
                  isCurrent ? '#ff4d1c' : isReached ? '#141312' : 'rgba(20, 19, 18, 0.22)'
                }
              />
              <text
                x={n.x}
                y={n.y - 16}
                textAnchor="middle"
                fill={
                  isCurrent
                    ? '#ff4d1c'
                    : isReached
                    ? 'rgba(20, 19, 18, 0.65)'
                    : 'rgba(20, 19, 18, 0.28)'
                }
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="2"
              >
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="journey-center-shell">
        <div className="journey-editorial-head">
          <h2 className="journey-eyebrow">What I Can Do?</h2>
          <div className="journey-sub-meta">
            <span>{stage.tag}</span>
            <span className="journey-kicker-sep">/</span>
            <span className="journey-pct">{Math.round(progress * 100)}%</span>
          </div>
        </div>

        {/* All 4 stages stacked and continuously scrubbed by scroll */}
        <div className="journey-stages-stack">
          {CAPABILITY_STEPS.map((s, i) => (
            <div
              key={s.step}
              ref={(el) => (stageRefs.current[i] = el)}
              className="journey-stage-layer"
            >
              <h3 className="journey-center-headline">
                <span className="jh-lead">{s.lead}</span>{' '}
                <em className="jh-highlight">{s.highlight}</em>
                <br />
                <span className="jh-tail">{s.tail}</span>{' '}
                <span className="jh-metric">{s.metric}</span>{' '}
                <span className="jh-metric-unit">{s.metricLabel}.</span>
              </h3>
              <p className="journey-center-summary">{s.summary}</p>
              <div className="journey-stack-line">{s.stack}</div>
            </div>
          ))}
        </div>

        <div className="journey-slider-track" aria-hidden="true">
          <div className="journey-slider-line" />
          <div
            className="journey-slider-fill"
            style={{ transform: `scaleX(${progress})` }}
          />
          <div
            className="journey-slider-circle"
            style={{ left: `${progress * 100}%` }}
          >
            {stage.step}
          </div>
        </div>
      </div>
    </section>
  );
}

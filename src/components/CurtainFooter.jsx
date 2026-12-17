import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUp, Check, Copy } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const WORDMARK = 'Harsha';

export default function CurtainFooter({ onScrollTop }) {
  const footerRef = useRef(null);
  const wordmarkRef = useRef(null);
  const charRefs = useRef([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const footer = footerRef.current;
    const wordmark = wordmarkRef.current;
    if (!footer || !wordmark) return;

    // Variable-font proximity weight & width morph (locked total width)
    let targetX = -9999;
    let targetY = -9999;
    let curX = -9999;
    let curY = -9999;
    let isInside = false;
    let rafId = 0;

    const curScaleX = WORDMARK.split('').map(() => 1);
    const curWeights = WORDMARK.split('').map(() => 780);

    const onMove = (e) => {
      isInside = true;
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const onLeave = () => {
      isInside = false;
    };

    const tick = () => {
      if (isInside) {
        if (curX < -5000) {
          curX = targetX;
          curY = targetY;
        } else {
          curX += (targetX - curX) * 0.18;
          curY += (targetY - curY) * 0.18;
        }
      }

      const radius = 210;

      // First pass: compute desired local expansion for hovered letters
      const rawBoost = charRefs.current.map((el) => {
        if (!el || !isInside) return 0;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(curX - cx, curY - cy);
        const prox = Math.max(0, 1 - dist / radius);
        return Math.pow(prox, 1.5);
      });

      const totalBoost = rawBoost.reduce((a, b) => a + b, 0);
      const count = charRefs.current.length;

      charRefs.current.forEach((el, idx) => {
        if (!el) return;

        // Only letters under cursor widen; non-hovered letters stay bold and
        // absorb the tiny delta evenly so total wordmark width never changes
        const boost = rawBoost[idx];
        const compensation = totalBoost > 0 ? totalBoost / count : 0;
        const targetSX = 1 + (boost - compensation) * 0.28;
        const targetWght = 760 + boost * 40;

        curScaleX[idx] += (targetSX - curScaleX[idx]) * 0.16;
        curWeights[idx] += (targetWght - curWeights[idx]) * 0.16;

        el.style.fontVariationSettings = `'wght' ${curWeights[idx].toFixed(
          0
        )}, 'wdth' 100`;
        el.style.transform = `scaleX(${curScaleX[idx].toFixed(3)})`;
      });

      rafId = requestAnimationFrame(tick);
    };

    wordmark.addEventListener('pointermove', onMove, { passive: true });
    wordmark.addEventListener('pointerleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      wordmark.removeEventListener('pointermove', onMove);
      wordmark.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const handleCopy = () => {
    navigator.clipboard?.writeText('hello@harsha.dev');
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <footer id="contact" ref={footerRef} className="curtain-footer">
      <div className="footer-vignette-glow" aria-hidden="true" />

      <div className="footer-top-ashish">
        <div className="footer-email-col">
          <div className="footer-email-headline-wrap">
            <a
              href="mailto:hello@harsha.dev"
              className="footer-giant-email"
              data-cursor="view"
            >
              <span>hello@harsha.dev</span>
              <span className="footer-arrow-badge" aria-hidden="true">
                <ArrowRight size={20} />
              </span>
            </a>
          </div>

          <div className="footer-status-row">
            <span className="footer-avail">
              <span className="footer-green-dot" />
              Available for Backend &amp; Systems Roles
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="footer-copy-link"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy address'}
            </button>
          </div>
        </div>

        <div className="footer-nav-columns">
          <div className="footer-col">
            <span className="footer-col-title">Navigate</span>
            <a href="#top">Overview</a>
            <a href="#journey">What I Do</a>
            <a href="#tech-core">Tech Core</a>
            <a href="#work">Projects</a>
          </div>
          <div className="footer-col">
            <span className="footer-col-title">Built With</span>
            <span>React &amp; Vite</span>
            <span>GSAP ScrollTrigger</span>
            <span>Lenis Smooth</span>
            <span>Vanilla CSS</span>
          </div>
          <div className="footer-col">
            <span className="footer-col-title">Connect</span>
            <a href="https://github.com" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://leetcode.com" target="_blank" rel="noreferrer">
              LeetCode
            </a>
            <button
              type="button"
              onClick={onScrollTop}
              className="footer-top-btn"
            >
              Back to top <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={wordmarkRef}
        className="footer-colossal-wordmark"
        aria-label="Harsha"
      >
        {WORDMARK.split('').map((ch, idx) => (
          <span
            key={idx}
            ref={(el) => (charRefs.current[idx] = el)}
            className="footer-var-char"
          >
            {ch}
          </span>
        ))}
      </div>
    </footer>
  );
}

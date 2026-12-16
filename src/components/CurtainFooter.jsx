import { useState } from 'react';
import { ArrowUp, Check, Copy } from 'lucide-react';

export default function CurtainFooter({ onScrollTop }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText('hello@harsha.dev');
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <footer id="contact" className="curtain-footer">
      <div className="footer-top-grid">
        <div>
          <span
            className="section-index"
            style={{ color: 'var(--ink-light-muted)' }}
          >
            /04 Let’s Build Something Resilient
          </span>
          <h2 className="footer-cta-title">
            Great products start with a <em>rock-solid</em> core.
          </h2>

          <div className="footer-email-row">
            <a
              href="mailto:hello@harsha.dev"
              className="footer-email-btn"
              data-cursor="view"
            >
              hello@harsha.dev
            </a>
            <button
              type="button"
              onClick={handleCopy}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.9rem 1.25rem',
                borderRadius: 999,
                border: '1px solid var(--border-dark)',
                color: 'var(--ink-light)',
                fontSize: '0.88rem',
              }}
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? 'Copied' : 'Copy email'}
            </button>
          </div>
        </div>

        {/* Warm-lit 3D Backend Terminal Studio Card */}
        <div className="footer-studio-card">
          <div className="footer-studio-glow" aria-hidden="true" />
          <div className="footer-desk-scene">
            <div
              className="footer-monitor"
              style={{
                width: 210,
                height: 108,
                padding: '0.75rem 0.9rem',
                flexDirection: 'column',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                background: 'linear-gradient(145deg, #101218 0%, #1d1522 100%)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.03em',
              }}
            >
              <span style={{ color: 'var(--accent-peach)' }}>
                harsha@core:~$ health
              </span>
              <span style={{ color: '#4ade80' }}>● 200 OK · 11ms p99</span>
              <span style={{ color: 'rgba(255,255,255,0.65)' }}>
                nodes: 12/12 healthy
              </span>
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--accent-peach)',
            }}
          >
            <span>Harsha · Backend Systems</span>
            <span>Open to Roles &amp; Builds</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <span>© 2026 Harsha · Engineered with React, Three.js, GSAP &amp; Lenis</span>
        <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
          <a href="#work">Systems</a>
          <a href="#capabilities">Architecture</a>
          <a href="#about">Philosophy</a>
          <button
            type="button"
            onClick={onScrollTop}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--accent-peach)',
            }}
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        HARSHA
      </div>
    </footer>
  );
}

import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [mode, setMode] = useState('default'); // 'default' | 'view' | 'drag' | 'hide'
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;

    let mx = -120;
    let my = -120;
    let cx = -120;
    let cy = -120;
    let raf = 0;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      const customTarget = e.target.closest?.('[data-cursor]');
      if (customTarget) {
        setMode(customTarget.getAttribute('data-cursor'));
        return;
      }
      const interactive = e.target.closest?.('a, button, .classic-rail-btn');
      setMode(interactive ? 'interactive' : 'default');
    };

    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    const tick = () => {
      cx += (mx - cx) * 0.18;
      cy += (my - cy) * 0.18;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      cancelAnimationFrame(raf);
    };
  }, []);

  const label =
    mode === 'drag'
      ? isPressed
        ? 'PULLING'
        : 'HOLD TO PULL'
      : mode === 'view'
      ? 'EXPLORE'
      : '';

  return (
    <div
      ref={cursorRef}
      className={`ox-cursor ${mode !== 'default' ? `is-${mode}` : ''} ${
        isPressed ? 'is-pressed' : ''
      }`}
      aria-hidden="true"
    >
      {label && <span className="ox-cursor-label">{label}</span>}
      <span className="ox-cursor-ring" />
      <span className="ox-cursor-dot" />
    </div>
  );
}

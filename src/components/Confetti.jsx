import { useEffect, useRef } from 'react';

const COLORS = ['#f5c15e', '#ffe3a1', '#d21f3c', '#ff6b6b', '#1f9d68', '#7fe0b0', '#fdf6e9', '#c9922f'];

// A celebration burst fired from the centre of the screen.
// Change the `burstKey` prop to fire again.
export default function Confetti({ burstKey }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!burstKey) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = w < 640 ? 100 : 180;

    const spawn = () => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
      const power = 7 + Math.random() * 9;
      return {
        x: w / 2 + (Math.random() - 0.5) * 140,
        y: h * 0.46 + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * power * (0.7 + Math.random() * 0.6),
        vy: Math.sin(angle) * power,
        g: 0.16 + Math.random() * 0.08,
        w: 5 + Math.random() * 7,
        h: 8 + Math.random() * 9,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.34,
        wob: Math.random() * Math.PI * 2,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        shape: Math.random() < 0.26 ? 'circle' : Math.random() < 0.22 ? 'star' : 'rect',
      };
    };

    const parts = Array.from({ length: count }, spawn);
    const start = performance.now();
    let raf = 0;

    const tick = (now) => {
      const t = now - start;
      ctx.clearRect(0, 0, w, h);
      let alive = 0;
      const fade = Math.max(0, Math.min(1, 1 - (t - 2800) / 1100));

      for (const p of parts) {
        p.vy += p.g;
        p.vx *= 0.991;
        p.vy *= 0.991;
        p.wob += 0.11;
        p.x += p.vx + Math.sin(p.wob) * 0.6;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y < h + 40) alive += 1;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = fade;
        ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.55, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'star') {
          ctx.fillRect(-p.w / 2, -1.6, p.w, 3.2);
          ctx.fillRect(-1.6, -p.w / 2, 3.2, p.w);
        } else {
          const squash = 0.35 + Math.abs(Math.cos(p.wob)) * 0.65;
          ctx.fillRect((-p.w * 0.5) | 0, (-p.h * squash * 0.5) | 0, p.w, p.h * squash);
        }
        ctx.restore();
      }

      if (t < 4200 && alive > 0) {
        raf = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [burstKey]);

  return <canvas ref={canvasRef} className="confetti-canvas" aria-hidden="true" />;
}

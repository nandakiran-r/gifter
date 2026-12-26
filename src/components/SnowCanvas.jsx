import { useEffect, useRef } from 'react';

// Full-screen canvas snowfall with depth: tiny far flakes, soft near flakes.
export default function SnowCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = true;
    let flakes = [];

    const makeFlake = (initial) => {
      const layer = Math.random(); // 0 = far, 1 = near
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : -12,
        r: 0.7 + layer * layer * 3.4,
        speed: 0.22 + layer * 1.05,
        drift: (Math.random() - 0.5) * 0.4,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.22 + layer * 0.62,
        glow: layer > 0.82,
      };
    };

    const build = () => {
      const count = reduce ? 26 : Math.max(36, Math.min(150, Math.round((w * h) / 11500)));
      flakes = Array.from({ length: count }, () => makeFlake(true));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      draw(performance.now());
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        if (!reduce) {
          f.phase += 0.012;
          f.y += f.speed;
          f.x += f.drift + Math.sin(f.phase) * 0.32;
          if (f.y > h + 12) Object.assign(f, makeFlake(false));
          if (f.x < -12) f.x = w + 12;
          else if (f.x > w + 12) f.x = -12;
        }
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${f.alpha})`;
        if (f.glow) {
          ctx.shadowColor = 'rgba(255,255,255,0.85)';
          ctx.shadowBlur = 9;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };

    const loop = () => {
      if (!running || reduce) return;
      draw();
      raf = requestAnimationFrame(loop);
    };

    const onVisibility = () => {
      running = !document.hidden;
      if (running && !reduce) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(loop);
      }
    };

    resize();
    if (!reduce) raf = requestAnimationFrame(loop);

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="snow-canvas" aria-hidden="true" />;
}

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

function Bow() {
  return (
    <svg className="bow" viewBox="0 0 140 96" aria-hidden="true">
      <g stroke="#94651a" strokeWidth="3" strokeLinejoin="round">
        <path d="M70 50 C56 82 36 88 22 82 L42 64 Z" fill="#e3ab42" />
        <path d="M70 50 C84 82 104 88 118 82 L98 64 Z" fill="#e3ab42" />
        <path d="M70 48 C42 10 8 12 12 36 C16 60 48 60 70 48 Z" fill="#f7c862" />
        <path d="M70 48 C98 10 132 12 128 36 C124 60 92 60 70 48 Z" fill="#f7c862" />
      </g>
      <path d="M66 46 C48 24 26 22 22 36 C38 33 54 40 66 46 Z" fill="#b98227" opacity="0.5" />
      <path d="M74 46 C92 24 114 22 118 36 C102 33 86 40 74 46 Z" fill="#b98227" opacity="0.5" />
      <ellipse cx="70" cy="48" rx="13" ry="14" fill="#ffd98a" stroke="#94651a" strokeWidth="3" />
    </svg>
  );
}

function Ribbons({ both = true }) {
  return (
    <>
      <span className="rib-v" />
      {both && <span className="rib-h" />}
    </>
  );
}

// The centrepiece: a real CSS-3D gift box that tilts toward the pointer.
// phase: 'idle' | 'unwrap'  (the unwrap choreography is driven by CSS keyframes)
export default function GiftBox({ name, phase = 'idle', onTap }) {
  const areaRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-40, -16]), {
    stiffness: 110,
    damping: 18,
    mass: 0.6,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [-25, -9]), {
    stiffness: 110,
    damping: 18,
    mass: 0.6,
  });

  const reduceRef = useRef(
    typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const handleMove = (e) => {
    if (phase !== 'idle' || reduceRef.current) return;
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const label = name ? `A wrapped Christmas present addressed to ${name}` : 'A wrapped Christmas present';

  return (
    <div
      ref={areaRef}
      className={`gift-area phase-${phase}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <span className="gift-aura" aria-hidden="true" />
      <span className="gift-burst" aria-hidden="true" />
      <span className="gift-floor" aria-hidden="true" />

      <div
        className="gift-scene"
        role={phase === 'idle' ? 'button' : 'img'}
        tabIndex={phase === 'idle' ? 0 : -1}
        aria-label={phase === 'idle' ? `${label}. Tap to enter your name.` : label}
        onClick={() => phase === 'idle' && onTap?.()}
        onKeyDown={(e) => {
          if (phase === 'idle' && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onTap?.();
          }
        }}
      >
        <motion.div className="gift-tilt" style={{ rotateX, rotateY }}>
          <div className="gift">
            {/* Box body */}
            <div className="gift-body">
              <div className="face face--back">
                <Ribbons />
              </div>
              <div className="face face--left">
                <Ribbons both={false} />
              </div>
              <div className="face face--right">
                <Ribbons both={false} />
              </div>
              <div className="face face--top">
                <Ribbons />
              </div>
              <div className="face face--front">
                <Ribbons />
                <span className="gift-tag">
                  To: <b>{name || 'You'}</b>
                </span>
              </div>
            </div>

            {/* Lid */}
            <div className="gift-lid">
              <div className="lid-face lid-back">
                <Ribbons />
              </div>
              <div className="lid-face lid-left">
                <Ribbons both={false} />
              </div>
              <div className="lid-face lid-right">
                <Ribbons both={false} />
              </div>
              <div className="lid-face lid-front">
                <Ribbons />
              </div>
              <div className="lid-face lid-top">
                <Ribbons />
                <Bow />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <span className="gift-spark spark-1" aria-hidden="true">✦</span>
      <span className="gift-spark spark-2" aria-hidden="true">✧</span>
      <span className="gift-spark spark-3" aria-hidden="true">✦</span>
      <span className="gift-spark spark-4" aria-hidden="true">✧</span>
    </div>
  );
}

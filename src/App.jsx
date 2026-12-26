import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

// Custom Christmas messages
const MESSAGES = [
  (name) => `Merry Christmas, ${name}! May your holidays be wrapped in joy, tied with love, and delivered straight to your heart. 🎄`,
  (name) => `Ho ho ho, ${name}! This little gift carries a big wish — that your season sparkles with magic, laughter, and warm cocoa by the fire. ☕✨`,
  (name) => `Dear ${name}, you're on the nice list (obviously). Wishing you a Christmas filled with sparkle, sweet surprises, and all your favorite things. 🎁`,
  (name) => `${name}, may your Christmas be bright, your heart be light, and your new year even brighter. Sending you holiday cheer! 🌟`,
  (name) => `A Christmas wish for you, ${name}: may peace find your home, joy find your table, and love find every corner of your days. 🕊️❤️`,
];

const SNOW_COUNT = 50;
const STAR_COUNT = 70;
const CONFETTI_COUNT = 120;
const ORNAMENT_COUNT = 12;

export default function App() {
  const [name, setName] = useState('');
  const [stage, setStage] = useState('intro'); // intro | opening | note
  const [isOpening, setIsOpening] = useState(false);
  const [confetti, setConfetti] = useState([]);
  const messageRef = useRef('');
  const timerRef = useRef(null);
  const presentRef = useRef(null);

  // Pick a message once and keep it stable
  useEffect(() => {
    const pick = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
    messageRef.current = pick(name || 'friend');
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [name]);

  // Generate confetti when note stage opens
  useEffect(() => {
    if (stage === 'note') {
      const pieces = Array.from({ length: CONFETTI_COUNT }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        duration: 0.9 + Math.random() * 1.8,
        delay: Math.random() * 0.8,
        size: 7 + Math.random() * 12,
        rotate: Math.random() * 360,
        bg: ['var(--red)', 'var(--green)', 'var(--cream)', 'var(--gold)'][Math.floor(Math.random() * 4)],
      }));
      setConfetti(pieces);
    }
  }, [stage]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    setIsOpening(true);
    timerRef.current = setTimeout(() => {
      setStage('opening');
    }, 800);
  };

  const handleOpenGift = () => {
    setStage('note');
  };

  const handleRestart = () => {
    setStage('intro');
    setIsOpening(false);
    setName('');
    setConfetti([]);
  };

  const snowflakes = useSnowflakes();
  const stars = useStars();
  const ornaments = useOrnaments();

  return (
    <div className="app">
      {/* Background gradient mesh */}
      <div className="mesh"></div>

      {/* Stars */}
      <div className="stars">
        {stars.map((s) => (
          <div
            key={s.id}
            className="star"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Snow */}
      <div className="snow-layer">
        {snowflakes.map((flake) => (
          <div
            key={flake.id}
            className="snowflake"
            style={{
              left: `${flake.left}%`,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              fontSize: `${flake.size}px`,
              opacity: flake.opacity,
            }}
          >
            {flake.char}
          </div>
        ))}
      </div>

      {/* Floating ornaments */}
      <div className="ornaments">
        {ornaments.map((o) => (
          <div
            key={o.id}
            className="ornament"
            style={{
              left: `${o.left}%`,
              top: `${o.top}%`,
              width: `${o.size}px`,
              height: `${o.size}px`,
              background: o.color,
              boxShadow: `0 0 20px ${o.color}, 0 0 40px ${o.color}`,
              animationDuration: `${o.duration}s`,
              animationDelay: `${o.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <header>
        <div className="logo">
          <span className="gift-icon">🎁</span>
          GIFTER
        </div>
        {stage !== 'intro' && (
          <button
            className="nav-btn"
            onClick={handleRestart}
            aria-label="Send another gift"
          >
            ↩ Send another gift
          </button>
        )}
      </header>

      {/* ===== INTRO / LANDING ===== */}
      {stage === 'intro' && (
        <section className="hero">
          {/* Present centerpiece */}
          <div className="present-wrap">
            <motion.div
              ref={presentRef}
              className="present"
              whileHover={{ scale: 1.04, rotate: 2 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleSubmit}
            >
              <div className="present-top" />
              <div className="present-side present-front" />
              <div className="present-side present-right" />
              <div className="ribbon vertical" />
              <div className="ribbon horizontal" />
              <div className="bow">
                <div className="loop loop-tl" />
                <div className="loop loop-tr" />
                <div className="loop loop-bl" />
                <div className="loop loop-br" />
                <div className="knot" />
              </div>
              <div className="present-glow" />
              <span className="present-tag">To: You</span>
            </motion.div>

            <p className="present-hint">
              {isOpening ? 'Unwrapping your gift…' : 'Tap the present to begin'}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hero-copy"
          >
            <span className="badge">A Christmas gift, just for you</span>
            <h1 className="title">
              What's your name,<br />
              <span className="gold">friend</span>?
            </h1>
            <p className="subtitle">
              Enter your name below to receive a custom Christmas note from Gifter.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            onSubmit={handleSubmit}
            className="entry-form"
          >
            <div className="input-wrapper">
              <label className="input-label">Your name</label>
              <input
                className="name-input"
                type="text"
                placeholder="e.g. Maya"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoFocus
                maxLength={24}
                disabled={isOpening}
              />
              <button
                type="submit"
                className={`enter-btn ${isOpening ? 'btn-loading' : ''}`}
                disabled={isOpening || !name.trim()}
              >
                {isOpening ? 'Opening…' : 'Open gift'}
              </button>
            </div>
            {!name.trim() && isOpening ? (
              <p className="input-error">Please enter your name</p>
            ) : null}
          </motion.form>
        </section>
      )}

      {/* ===== OPENING ===== */}
      {stage === 'opening' && (
        <section className="reveal">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', damping: 16, stiffness: 120 }}
          >
            <div className="gift-stage">
              <div
                className="gift-box"
                onClick={handleOpenGift}
                role="button"
                tabIndex={0}
                aria-label="Open your Christmas gift"
                onKeyDown={(e) => e.key === 'Enter' && handleOpenGift()}
              >
                <div className="gift-face gift-front">
                  <div className="gift-ribbon" />
                  <div className="gift-bow" />
                  <div className="shine" />
                </div>
                <div className="gift-face gift-back" />
                <div className="gift-side" />
                <div className="gift-lid" />
                <div className="tag">To: {name.trim() || 'friend'}</div>
              </div>
            </div>
            <p className="hint">Click the gift to open it 🎁</p>
          </motion.div>
        </section>
      )}

      {/* ===== NOTE ===== */}
      {stage === 'note' && (
        <section className="reveal">
          <div className="note-card">
            <div className="note-seal">🎄</div>
            <h2 className="note-title">Merry Christmas! 🎄</h2>
            <p className="to-line">To: {name.trim()}</p>
            <p className="note-body">{messageRef.current}</p>
            <p className="note-signature">— With love, Gifter 🎁</p>
            <button className="btn-retry" onClick={handleRestart}>
              Send another gift
            </button>
          </div>
          <div className="confetti">
            {confetti.map((p) => (
              <div
                key={p.id}
                className="confetti-piece"
                style={{
                  left: `${p.left}%`,
                  animationDuration: `${p.duration}s`,
                  animationDelay: `${p.delay}s`,
                  fontSize: `${p.size}px`,
                  background: p.bg,
                  transform: `rotate(${p.rotate}deg)`,
                }}
              />
            ))}
          </div>
        </section>
      )}

      <footer>
        Gifter • A Christmas gift experience &nbsp;·&nbsp; Made with ❤️ and ✨
      </footer>
    </div>
  );
}

// --- Helpers ---

function useSnowflakes() {
  const ref = useRef();
  if (!ref.current) {
    const chars = ['❄', '❅', '❆', '*', '·'];
    ref.current = Array.from({ length: SNOW_COUNT }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: 10 + Math.random() * 20,
      delay: Math.random() * 20,
      size: 12 + Math.random() * 18,
      opacity: 0.4 + Math.random() * 0.6,
      char: chars[Math.floor(Math.random() * chars.length)],
    }));
  }
  return ref.current;
}

function useStars() {
  const ref = useRef();
  if (!ref.current) {
    ref.current = Array.from({ length: STAR_COUNT }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 1 + Math.random() * 3,
      duration: 3 + Math.random() * 5,
      delay: Math.random() * 6,
    }));
  }
  return ref.current;
}

function useOrnaments() {
  const ref = useRef();
  if (!ref.current) {
    const colors = ['#d0021b', '#0b7a3c', '#f2b84b', '#fffaf0'];
    ref.current = Array.from({ length: ORNAMENT_COUNT }, (_, i) => ({
      id: i,
      left: 10 + Math.random() * 80,
      top: -10 + Math.random() * 90,
      size: 14 + Math.random() * 26,
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: 6 + Math.random() * 8,
      delay: Math.random() * 5,
    }));
  }
  return ref.current;
}

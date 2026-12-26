import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

// Custom Christmas messages
const MESSAGES = [
  (name) => `Merry Christmas, ${name}! May your holidays be wrapped in joy, tied with love, and delivered straight to your heart. 🎄`,
  (name) => `Ho ho ho, ${name}! This little gift carries a big wish — that your season sparkles with magic, laughter, and warm cocoa by the fire. ☕✨`,
  (name) => `Dear ${name}, you're on the nice list (obviously). Wishing you a Christmas filled with sparkle, sweet surprises, and all your favorite things. 🎁`,
  (name) => `${name}, may your Christmas be bright, your heart be light, and your new year even brighter. Sending you holiday cheer! 🌟`,
  (name) => `A Christmas wish for you, ${name}: may peace find your home, joy find your table, and love find every corner of your days. 🕊️❤️`,
];

const SNOW_COUNT = 46;
const STAR_COUNT = 60;
const CONFETTI_COUNT = 90;

export default function App() {
  const [name, setName] = useState('');
  const [stage, setStage] = useState('intro'); // intro | opening | note
  const [isOpening, setIsOpening] = useState(false);
  const [confetti, setConfetti] = useState([]);
  const messageRef = useRef('');
  const timerRef = useRef(null);
  const confettiRef = useRef(null);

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
        duration: 0.8 + Math.random() * 1.6,
        delay: Math.random() * 0.6,
        size: 6 + Math.random() * 10,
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
    }, 700);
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

  return (
    <div className="app">
      {/* Background */}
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
      <div className="snow-container">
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

      {/* Header */}
      <header>
        <div className="logo">
          <span className="gift">🎁</span>
          GIFTER
        </div>
        {stage !== 'intro' && (
          <button
            className="nav-user"
            onClick={handleRestart}
            style={{ cursor: 'pointer', opacity: 0.9, transition: 'opacity 0.2s', background: 'none', border: 'none', color: 'inherit', font: 'inherit' }}
          >
            ↩ Send another gift
          </button>
        )}
      </header>

      {stage === 'intro' && (
        <section className="hero">
          <div className="tree-decor" aria-label="Christmas tree">
            <svg
              viewBox="0 0 240 320"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-labelledby="treeTitle treeDesc"
            >
              <title id="treeTitle">Christmas tree</title>
              <desc id="treeDesc">A festive decorated Christmas tree with lights and a star</desc>
              {/* Tree layers */}
              <g fill="#0b7a3c">
                <polygon points="120,20 150,90 90,90" />
                <polygon points="120,60 165,140 75,140" />
                <polygon points="120,110 180,190 60,190" />
                <polygon points="120,170 195,250 45,250" />
                <polygon points="120,230 210,300 30,300" />
              </g>
              <rect x="108" y="290" width="24" height="30" fill="#7a521a" />
              {/* Lights */}
              <g fill="#f2b84b">
                <circle cx="78" cy="95" r="3" />
                <circle cx="162" cy="95" r="3" />
                <circle cx="62" cy="145" r="3" />
                <circle cx="178" cy="145" r="3" />
                <circle cx="48" cy="200" r="3" />
                <circle cx="192" cy="200" r="3" />
                <circle cx="40" cy="255" r="3" />
                <circle cx="200" cy="255" r="3" />
                <circle cx="120" cy="220" r="3.5" />
              </g>
              <g fill="#f2b84b">
                <polygon points="120,10 130,35 145,35 132,45 138,60 120,50 102,60 108,45 95,35 110,35" />
              </g>
            </svg>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="title">
              A Christmas gift<span className="gold"> for you</span>
            </h1>
            <p className="subtitle">
              Enter your name to open a custom note from Gifter this holiday season.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <form className="entry-card" onSubmit={handleSubmit}>
              <h2>What's your name?</h2>
              <p>Type it in and let the magic begin ✨</p>
              <div className="form-group">
                <input
                  className="input"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoFocus
                  maxLength={30}
                  disabled={isOpening}
                />
                <button
                  type="submit"
                  className={`btn-enter ${isOpening ? 'btn-loading' : ''}`}
                  disabled={isOpening || !name.trim()}
                >
                  {isOpening ? 'Opening…' : 'Enter Gifter'}
                </button>
              </div>
            </form>
          </motion.div>
        </section>
      )}

      {stage === 'opening' && (
        <section className="reveal">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', damping: 14, stiffness: 100 }}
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
            <p className="subtitle" style={{ marginTop: '0.5rem', color: '#cbd5e1', fontSize: '1rem' }}>
              Click the gift to open it 🎁
            </p>
          </motion.div>
        </section>
      )}

      {stage === 'note' && (
        <section className="reveal">
          <div className="note-card">
            <h2>Merry Christmas! 🎄</h2>
            <p className="to-line">To: {name.trim()}</p>
            <p className="note-body">{messageRef.current}</p>
            <p className="note-signature">— With love, Gifter 🎁</p>
            <button className="btn-retry" onClick={handleRestart}>
              Send another gift
            </button>
          </div>
          <div className="confetti" ref={confettiRef}>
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
      duration: 10 + Math.random() * 15,
      delay: Math.random() * 20,
      size: 10 + Math.random() * 14,
      opacity: 0.5 + Math.random() * 0.5,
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
      size: 1 + Math.random() * 2,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 5,
    }));
  }
  return ref.current;
}

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import SnowCanvas from './components/SnowCanvas';
import Confetti from './components/Confetti';
import GiftBox from './components/GiftBox';
import NameForm from './components/NameForm';
import NoteCard from './components/NoteCard';
import { pickMessage } from './data/messages';
import { playClick, playReveal, playUnwrap } from './utils/sound';

const STORAGE_KEY = 'gifter:name';

function readSavedName() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

function Sparkle({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M12 1.5c.6 5.4 5.1 9.9 10.5 10.5C17.1 12.6 12.6 17.1 12 22.5 11.4 17.1 6.9 12.6 1.5 12 6.9 11.4 11.4 6.9 12 1.5Z" />
    </svg>
  );
}

function SoundIcon({ on }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 9v6h4l5 4V5L8 9H4Z" />
      {on ? (
        <>
          <path d="M16.5 8.5a5 5 0 0 1 0 7" />
          <path d="M19 6a8.5 8.5 0 0 1 0 12" />
        </>
      ) : (
        <path d="m17 9 5 5m0-5-5 5" />
      )}
    </svg>
  );
}

export default function App() {
  const [stage, setStage] = useState('landing'); // landing | unwrapping | note
  const [name, setName] = useState(readSavedName);
  const [note, setNote] = useState('');
  const [error, setError] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [burstKey, setBurstKey] = useState(0);

  const inputRef = useRef(null);
  const timers = useRef([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  // Twinkling star field
  const stars = useMemo(
    () =>
      Array.from({ length: 28 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 1 + Math.random() * 2.2,
        delay: Math.random() * 5,
        duration: 2.6 + Math.random() * 3.4,
        opacity: 0.35 + Math.random() * 0.55,
      })),
    []
  );

  const focusInput = useCallback(() => inputRef.current?.focus(), []);

  const handleNameChange = (value) => {
    setName(value);
    if (error) setError(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim().replace(/\s+/g, ' ');
    if (!trimmed) {
      setError(true);
      focusInput();
      return;
    }
    clearTimers();
    setName(trimmed);
    setError(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, trimmed);
    } catch {
      /* storage unavailable */
    }
    setNote(pickMessage(trimmed));
    setStage('unwrapping');
    playUnwrap(soundOn);
    timers.current.push(
      setTimeout(() => {
        setStage('note');
        setBurstKey((k) => k + 1);
        playReveal(soundOn);
      }, 2000)
    );
  };

  const handleRestart = () => {
    clearTimers();
    playClick(soundOn);
    setStage('landing');
    setNote('');
    setError(false);
    timers.current.push(setTimeout(() => inputRef.current?.focus(), 450));
  };

  const toggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev;
      if (next) playClick(true);
      return next;
    });
  };

  const liveMessage =
    stage === 'unwrapping'
      ? 'Unwrapping your gift'
      : stage === 'note'
        ? `Your Christmas note is ready, ${name}`
        : '';

  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        {/* Ambient background */}
        <div className="bg" aria-hidden="true">
          <div className="aurora aurora-a" />
          <div className="aurora aurora-b" />
          <div className="aurora aurora-c" />
          <div className="bg-vignette" />
        </div>

        <div className="twinkles" aria-hidden="true">
          {stars.map((s, i) => (
            <span
              key={i}
              className="twinkle"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                opacity: s.opacity,
                animationDelay: `${s.delay}s`,
                animationDuration: `${s.duration}s`,
              }}
            />
          ))}
        </div>

        <SnowCanvas />
        <Confetti burstKey={burstKey} />

        <header className="site-header">
          <a
            className="brand"
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              if (stage !== 'landing') handleRestart();
              else focusInput();
            }}
            aria-label="Gifter — Christmas Edition"
          >
            <span className="brand-mark">
              <Sparkle size={22} />
            </span>
            <span className="brand-name">Gifter</span>
            <span className="brand-sub">Christmas Edition</span>
          </a>

          <button
            type="button"
            className={`sound-btn${soundOn ? ' is-on' : ''}`}
            onClick={toggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Sound on. Turn sound off' : 'Sound off. Turn sound on'}
          >
            <SoundIcon on={soundOn} />
            <span>{soundOn ? 'Sound on' : 'Sound off'}</span>
          </button>
        </header>

        <p className="sr-only" role="status" aria-live="polite">
          {liveMessage}
        </p>

        <AnimatePresence mode="wait">
          {stage === 'landing' && (
            <motion.main
              key="landing"
              className="hero"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
            >
              <div className="hero-inner">
                <div className="hero-copy">
                  <motion.span
                    className="eyebrow"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.5 }}
                  >
                    <Sparkle size={13} />
                    A little something from Gifter
                  </motion.span>

                  <motion.h1
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.18, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  >
                    Unwrap your <em>Christmas</em> surprise.
                  </motion.h1>

                  <motion.p
                    className="lede"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                  >
                    Tell me your name and I&apos;ll hand-wrap a note of holiday cheer —
                    sealed with love, just for you.
                  </motion.p>
                </div>

                <motion.div
                  className="form-slot"
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.42, duration: 0.6 }}
                >
                  <NameForm
                    inputRef={inputRef}
                    name={name}
                    onNameChange={handleNameChange}
                    onSubmit={handleSubmit}
                    busy={false}
                    error={error}
                  />
                </motion.div>

                <motion.div
                  className="gift-slot"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <GiftBox name={name.trim()} phase="idle" onTap={focusInput} />
                  <p className="gift-caption">
                    {name.trim()
                      ? 'Ready when you are — tap “Unwrap my gift”'
                      : 'Wrapped just for you — add your name to open it'}
                  </p>
                </motion.div>
              </div>
            </motion.main>
          )}

          {stage === 'unwrapping' && (
            <motion.main
              key="unwrapping"
              className="stage-wrap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
            >
              <div className="unwrap-inner">
                <p className="unwrap-kicker">Hold tight, {name}</p>
                <h2 className="unwrap-title">
                  Unwrapping your gift
                  <span className="dots" aria-hidden="true">
                    <i>.</i>
                    <i>.</i>
                    <i>.</i>
                  </span>
                </h2>
                <GiftBox name={name} phase="unwrap" />
              </div>
            </motion.main>
          )}

          {stage === 'note' && (
            <motion.main
              key="note"
              className="stage-wrap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="note-stage">
                <p className="unwrap-kicker note-kicker-top">Your gift is open</p>
                <NoteCard
                  name={name}
                  note={note}
                  soundOn={soundOn}
                  onRestart={handleRestart}
                />
                <p className="note-footnote">
                  Made with warmth, a little magic &amp; plenty of snow ❄️
                </p>
              </div>
            </motion.main>
          )}
        </AnimatePresence>

        <footer className="site-footer">
          <span>Gifter</span> · wrapped with warmth · delivered with snow
        </footer>
      </div>
    </MotionConfig>
  );
}

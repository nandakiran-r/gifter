import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { playClick } from '../utils/sound';

export default function NoteCard({ name, note, soundOn, onRestart }) {
  const [copied, setCopied] = useState(false);
  const headingRef = useRef(null);
  const timer = useRef(null);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    return () => clearTimeout(timer.current);
  }, []);

  const copyNote = async () => {
    const text = `${note}\n\n— With love, Gifter 🎁`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      playClick(soundOn);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard unavailable — silently ignore */
    }
  };

  return (
    <motion.article
      className="note"
      initial={{ opacity: 0, y: 46, scale: 0.9, rotate: -1.5 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 170, damping: 19, mass: 0.9 }}
    >
      <div className="note-inner">
        <div className="note-seal" aria-hidden="true">
          <span>G</span>
        </div>

        <p className="note-kicker">A little Christmas note for</p>
        <h2 className="note-to" ref={headingRef} tabIndex={-1}>
          {name}
        </h2>

        <div className="note-rule" aria-hidden="true">
          <span />
          <i>✦</i>
          <span />
        </div>

        <p className="note-text">{note}</p>

        <div className="note-sign">
          <span>With love &amp; a little holly,</span>
          <strong>Gifter</strong>
        </div>

        <div className="note-actions">
          <motion.button
            type="button"
            className="btn btn-primary btn-note"
            onClick={onRestart}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Wrap another gift
          </motion.button>
          <motion.button
            type="button"
            className={`btn btn-ghost btn-note${copied ? ' is-copied' : ''}`}
            onClick={copyNote}
            whileTap={{ scale: 0.97 }}
          >
            {copied ? 'Copied ✓' : 'Copy note'}
          </motion.button>
        </div>
      </div>

      <span className="note-corner corner-tl" aria-hidden="true">✦</span>
      <span className="note-corner corner-br" aria-hidden="true">✦</span>
    </motion.article>
  );
}

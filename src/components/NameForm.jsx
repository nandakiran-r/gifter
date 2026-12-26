import { motion } from 'framer-motion';

export default function NameForm({ inputRef, name, onNameChange, onSubmit, busy, error }) {
  return (
    <form
      className={`name-form${error ? ' is-error' : ''}`}
      onSubmit={onSubmit}
      noValidate
    >
      <label className="field-label" htmlFor="gifter-name">
        Your name
      </label>

      <div className="field-row">
        <div className="field">
          <span className="field-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
              <path d="M4.5 20c.8-3.6 3.7-5.5 7.5-5.5s6.7 1.9 7.5 5.5" />
            </svg>
          </span>
          <input
            id="gifter-name"
            ref={inputRef}
            className="field-input"
            type="text"
            placeholder="e.g. Ananya"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            maxLength={24}
            autoComplete="given-name"
            autoFocus
            disabled={busy}
            aria-invalid={error || undefined}
            aria-describedby="name-hint"
          />
        </div>

        <motion.button
          type="submit"
          className="btn btn-primary btn-enter"
          disabled={busy}
          whileTap={{ scale: 0.97 }}
        >
          <span>{busy ? 'Unwrapping…' : 'Unwrap my gift'}</span>
          {!busy && (
            <svg
              className="btn-arrow"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          )}
        </motion.button>
      </div>

      <p id="name-hint" className="form-hint" aria-live="polite">
        {error
          ? 'Please tell me your name first ✨'
          : 'Takes 5 seconds · No sign-up · Made with love'}
      </p>
    </form>
  );
}

import { useEffect, useRef, useState } from 'react';
import { tryUnlock } from '../caseAccess';

function LockForm({ onUnlock }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    if (!password.trim() || checking) return;
    setChecking(true);
    const ok = await tryUnlock(password);
    setChecking(false);
    if (ok) {
      onUnlock();
    } else {
      setError('That password didn’t match. Try again or email me for access.');
      inputRef.current?.select();
    }
  };

  return (
    <form className="case-lock-form" onSubmit={submit}>
      <label className="case-lock-label" htmlFor="case-lock-password">
        Password
      </label>
      <div className="case-lock-row">
        <input
          id="case-lock-password"
          ref={inputRef}
          type="password"
          value={password}
          autoComplete="off"
          onChange={(event) => {
            setPassword(event.target.value);
            setError('');
          }}
        />
        <button type="submit" disabled={checking}>
          {checking ? 'Checking…' : 'Unlock'}
        </button>
      </div>
      {error && (
        <p className="case-lock-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

// One password (and one session unlock) covers every locked case study.
function LockIntro({ titleId }) {
  return (
    <>
      <div className="case-lock-glyph" aria-hidden="true">🔒</div>
      <h3 id={titleId}>This case study is locked</h3>
      <p>
        This project is under NDA. Enter the password from <strong>my résumé</strong> or{' '}
        <a href="mailto:vaibhavsingh1909@gmail.com?subject=Portfolio%20walkthrough">email me for a walkthrough</a>.
      </p>
    </>
  );
}

// Modal shown when a locked work card's CTA is clicked on the home page.
export function CaseLockDialog({ open, onClose, onUnlock }) {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    if (open) element.showModal();
    return () => element.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className="case-lock-overlay"
      aria-labelledby="case-lock-title"
      onCancel={onClose}
      onClick={onClose}
    >
      {open && (
        <div className="case-lock-card" onClick={(event) => event.stopPropagation()}>
          <LockIntro titleId="case-lock-title" />
          <LockForm onUnlock={onUnlock} />
          <button type="button" className="case-lock-dismiss" onClick={onClose}>
            Not now
          </button>
        </div>
      )}
    </dialog>
  );
}

// Full-page gate for anyone hitting the case-study URL directly.
export function CaseLockScreen({ onUnlock }) {
  return (
    <div className="case-lock-page">
      <div className="case-lock-card">
        <LockIntro />
        <LockForm onUnlock={onUnlock} />
        <a className="case-lock-back" href="#work">← Back to work</a>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { LINKS } from '../data/content.js';

/** Two-line display heading: pass one node per line; wrap emphasis in <em>. */
export function LineHeading({ lines }) {
  return (
    <h2>
      {lines.map((line, i) => (
        <span className="ln" key={i}>
          <span>{line}</span>
        </span>
      ))}
    </h2>
  );
}

export function ListenButtons({ className = 'listen rv', style }) {
  return (
    <div className={className} style={style}>
      <a className="lst sp" href={LINKS.spotify} target="_blank" rel="noopener noreferrer">Listen on Spotify ↗</a>
      <a className="lst am" href={LINKS.appleMusic} target="_blank" rel="noopener noreferrer">Listen on Apple Music ↗</a>
    </div>
  );
}

/**
 * Demo form: opens the visitor's email app with the answers filled in.
 * Without `to` it only shows `done` (used for the newsletter sign-up).
 * Swap onSubmit for a request to your form or email service in production.
 */
export function MailForm({ to, subject, className, done, children }) {
  const [status, setStatus] = useState('');
  const onSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!to) {
      setStatus(done);
      form.reset();
      return;
    }
    const body = [...new FormData(form)].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
    setStatus(`Opening your email app… (demo address: ${to})`);
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <>
      <form className={className} onSubmit={onSubmit}>{children}</form>
      <div className="st2" role="status">{status}</div>
    </>
  );
}

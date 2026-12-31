import { useEffect, useState } from 'react';

const ROLES = ['Full Stack Software Engineer', 'Forward Deployed Engineer', 'Backend Engineer', 'AI Agent Developer', 'System Design'];

const TYPE_MS = 65;
const DELETE_MS = 35;
const HOLD_MS = 2200;

const TypingRole = () => {
  // Starts with the first role already written, so the title is never empty on load.
  const [{ role, length, deleting }, setState] = useState({ role: 0, length: ROLES[0].length, deleting: false });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const full = !deleting && length === ROLES[role].length;
    const timer = setTimeout(
      () => {
        if (full) setState({ role, length, deleting: true });
        else if (deleting && length === 0) setState({ role: (role + 1) % ROLES.length, length: 1, deleting: false });
        else setState({ role, length: length + (deleting ? -1 : 1), deleting });
      },
      full ? HOLD_MS : deleting ? DELETE_MS : TYPE_MS,
    );
    return () => clearTimeout(timer);
  }, [role, length, deleting]);

  return (
    <p className="mb-5 whitespace-nowrap font-display text-xl font-semibold text-accent sm:text-2xl md:text-3xl">
      <span className="sr-only">{ROLES[0]}</span>
      <span aria-hidden="true">
        {ROLES[role].slice(0, length)}
        <span className="caret">{'\u200b'}</span>
      </span>
    </p>
  );
};

export default TypingRole;

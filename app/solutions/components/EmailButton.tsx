'use client';

import { useState } from 'react';
import { track } from '@vercel/analytics';
import { CONTACT_EMAIL } from '../config';
import s from '../solutions.module.css';

// "Email us" without printing the address on the page. The link opens the
// visitor's email app; the click also copies the address, as a fallback for
// people whose browser has no email app set up.
export default function EmailButton({ subject }: { subject: string }) {
  const [status, setStatus] = useState('');

  const onClick = async () => {
    track('Email us clicked', { page: window.location.pathname });
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setStatus('Our email address is copied. If no email app opened, paste it into a new message.');
    } catch {
      // Copy blocked: the mailto link still opens the email app.
    }
  };

  return (
    <span className={s.emailWrap}>
      <a className={s.btnGhost} href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`} onClick={onClick}>
        Email us
      </a>
      <span className={s.emailStatus} role="status">{status}</span>
    </span>
  );
}

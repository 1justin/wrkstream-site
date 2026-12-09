'use client';

import { useState } from 'react';
import { track } from '@vercel/analytics';
import s from '../solutions.module.css';

// A ready-to-forward note a carrier rep can paste into an email to an agency.
export default function CopyIntro({ subject, body }: { subject: string; body: string }) {
  const [status, setStatus] = useState('');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
      setStatus('Copied. Paste it into an email to an agency.');
      track('Partner intro copied');
    } catch {
      setStatus('Copy is blocked in this browser. Select the text above and copy it manually.');
    }
  };

  return (
    <div className={s.intro}>
      <div className={s.introMail}>
        <div className={s.introSubject}><span>Subject</span>{subject}</div>
        <p className={s.introBody}>{body}</p>
      </div>
      <div className={s.introActions}>
        <button type="button" className={s.btnPrimary} onClick={copy}>Copy introduction</button>
        <a className={s.btnGhostDark} href={`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`} onClick={() => track('Partner intro emailed')}>
          Open in email
        </a>
      </div>
      <p className={s.copyStatus} role="status">{status}</p>
    </div>
  );
}

'use client';

import { useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import s from '../solutions.module.css';

type Props = {
  src: string | null;
  poster: string | null;
  captions: string | null;
  length: string;
  title: string;
  /** Show a placeholder when there is no video yet (local development only). */
  placeholder: boolean;
};

export default function VideoSlot({ src, poster, captions, length, title, placeholder }: Props) {
  const played = useRef(false);
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  if (!src) {
    if (!placeholder) return null;
    return (
      <div className={s.videoFrame}>
        <div className={s.videoPlaceholder} role="img" aria-label="Video placeholder">
          <span className={s.videoPlay} aria-hidden="true">▶</span>
          <strong>{title}</strong>
          <span>Voiceover video coming soon · {length}</span>
          <span className={s.draftBadge}>Placeholder · hidden in production until a video is added</span>
        </div>
      </div>
    );
  }

  return (
    <div className={s.videoFrame}>
      <video
        ref={video}
        controls={started}
        playsInline
        preload="metadata"
        poster={poster ?? undefined}
        aria-label={title}
        onPlay={() => {
          setStarted(true);
          if (!played.current) { played.current = true; track('Agency video played'); }
        }}
      >
        <source src={src} />
        {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
      </video>
      {/* Until the first play, the whole cover is one big play button. */}
      {!started && (
        <button
          type="button"
          className={s.videoStart}
          aria-label={`Play video: ${title} (${length})`}
          onClick={() => { setStarted(true); video.current?.play(); }}
        />
      )}
    </div>
  );
}

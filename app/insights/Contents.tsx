'use client';

import { useEffect, useState } from 'react';
import i from './insights.module.css';

// "In this article" list for the side rail. It reads the section headings out
// of the article once the page loads, so writers never maintain it by hand.
export default function Contents({ target }: { target: string }) {
  const [items, setItems] = useState<{ id: string; text: string }[]>([]);

  useEffect(() => {
    const found = [...document.querySelectorAll<HTMLElement>(`#${target} h2`)].map((h, n) => {
      if (!h.id) h.id = `section-${n + 1}`;
      return { id: h.id, text: h.textContent ?? '' };
    });
    // One-time read of the rendered article; nothing here re-triggers it.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(found);
  }, [target]);

  if (items.length < 3) return null;
  return (
    <nav className={i.contents} aria-label="In this article">
      <p className={i.railTitle}>In this article</p>
      <ol>{items.map((it) => <li key={it.id}><a href={`#${it.id}`}>{it.text}</a></li>)}</ol>
    </nav>
  );
}

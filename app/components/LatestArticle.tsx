'use client';

import { createContext, useContext, type ReactNode } from 'react';

/** The one published article the header features. Chosen on the server so the
 *  full article list (including unpublished entries) never reaches the browser. */
export type LatestArticle = { title: string; dek: string; href: string } | null;

const Ctx = createContext<LatestArticle>(null);

export function LatestArticleProvider({ value, children }: { value: LatestArticle; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useLatestArticle = () => useContext(Ctx);

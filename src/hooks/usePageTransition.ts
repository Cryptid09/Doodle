import { createContext, useContext } from 'react';

export interface PageTransitionContextValue {
  transitionTo: (to: string) => void;
}

export const PageTransitionContext = createContext<PageTransitionContextValue | null>(null);

export function usePageTransition() {
  const ctx = useContext(PageTransitionContext);
  if (!ctx) {
    throw new Error('usePageTransition must be used inside <PageTransition>');
  }
  return ctx;
}

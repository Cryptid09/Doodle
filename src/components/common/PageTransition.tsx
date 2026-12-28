import React, { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Link, useLocation, useNavigate, type LinkProps } from 'react-router-dom';
import { PageTransitionContext, usePageTransition } from '../../hooks/usePageTransition';

export interface PageTransitionProps {
  columnCount?: number;
  accentColor?: string;
  bgColor?: string;
  textColor?: string;
  children: React.ReactNode;
}

/**
 * Adapted from Zenora UI's "Page Transition" component.
 * Orchestrates a multi-column staggered GSAP wipe across real react-router-dom routes.
 */
export function PageTransition({
  columnCount = 6,
  accentColor = 'var(--card)',
  bgColor = 'var(--paper)',
  textColor = 'var(--ink)',
  children,
}: PageTransitionProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);
  const transitioningRef = useRef(false);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
    };
  }, []);

  const transitionTo = useCallback(
    (to: string) => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const [targetPathRaw, targetHash] = to.split('#');
      const targetPath = targetPathRaw || '/';

      // Same route: just scroll smoothly to the section or top without wiping.
      if (targetPath === pathname) {
        if (targetHash) {
          document.getElementById(targetHash)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        }
        return;
      }

      if (transitioningRef.current) return;

      if (reduced) {
        navigate(to);
        if (!targetHash) window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      transitioningRef.current = true;
      const cols = colRefs.current.filter((el): el is HTMLDivElement => el !== null);
      const content = contentRef.current;

      const tl = gsap.timeline({
        onComplete: () => {
          transitioningRef.current = false;
          // Clear inline transform/opacity so sticky headers and blend modes stay un-isolated.
          if (content) gsap.set(content, { clearProps: 'transform,opacity' });
        },
      });
      timelineRef.current = tl;

      // 1. Subtle exit for current page content
      if (content) {
        tl.to(content, {
          opacity: 0,
          y: -18,
          duration: 0.28,
          ease: 'power2.in',
        });
      }

      // 2. Sweep columns in to cover the viewport
      tl.set(cols, { y: '100%' })
        .to(
          cols,
          {
            y: '0%',
            duration: 0.56,
            ease: 'power4.inOut',
            stagger: 0.05,
          },
          content ? '-=0.14' : 0,
        )
        // 3. Swap route while fully covered
        .add(() => {
          navigate(to);
          if (targetHash) {
            window.setTimeout(() => {
              document.getElementById(targetHash)?.scrollIntoView({ behavior: 'auto' });
            }, 30);
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
          if (content) gsap.set(content, { opacity: 0, y: 24 });
        })
        // Brief hold so the new route paints beneath the curtain.
        .to({}, { duration: 0.06 })
        // 4. Sweep columns up and out
        .to(cols, {
          y: '-100%',
          duration: 0.56,
          ease: 'power4.inOut',
          stagger: 0.05,
        });

      // 5. Bring new route content cleanly into view
      if (content) {
        tl.to(
          content,
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
          },
          '-=0.34',
        );
      }
    },
    [navigate, pathname],
  );

  return (
    <PageTransitionContext.Provider value={{ transitionTo }}>
      <div
        className="pt-root"
        style={
          {
            '--pt-accent': accentColor,
            '--pt-bg': bgColor,
            '--pt-text': textColor,
          } as React.CSSProperties
        }
      >
        <div ref={contentRef} className="pt-content">
          {children}
        </div>

        <div className="pt-curtain" aria-hidden="true">
          {Array.from({ length: columnCount }).map((_, idx) => (
            <div
              key={idx}
              ref={(el) => {
                colRefs.current[idx] = el;
              }}
              className="pt-col"
            />
          ))}
        </div>
      </div>
    </PageTransitionContext.Provider>
  );
}

/** Drop-in replacement for react-router-dom <Link> that triggers the column wipe. */
export function TransitionLink({ to, onClick, ...rest }: LinkProps) {
  const { transitionTo } = usePageTransition();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      typeof to !== 'string'
    ) {
      return;
    }
    e.preventDefault();
    transitionTo(to);
  };

  return <Link to={to} onClick={handleClick} {...rest} />;
}

export default PageTransition;

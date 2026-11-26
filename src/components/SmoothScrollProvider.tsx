'use client';

import React, { Suspense, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ensureGsapRegistered, ScrollTrigger } from '@/lib/gsap';

function ScrollResetOnRouteChange() {
  const pathname = usePathname();

  useEffect(() => {
    ensureGsapRegistered();

    // If navigating without a hash target (e.g., clicking any artwork /acervo/[slug]),
    // force scroll cleanly to the very top so detail pages never open at the bottom.
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={null}>
        <ScrollResetOnRouteChange />
      </Suspense>
      {children}
    </>
  );
}

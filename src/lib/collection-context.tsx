'use client';

import React, { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from 'react';

interface CollectionContextValue {
  savedSlugs: string[];
  isSaved: (slug: string) => boolean;
  toggleSaved: (slug: string) => void;
  clearSaved: () => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  cursorLabel: string | null;
  setCursorLabel: (label: string | null) => void;
}

const STORAGE_KEY = 'ars-nova-curated-collection-v1';
const DEFAULT_SLUGS: string[] = [
  'arquitetura-do-chiaroscuro',
  'sakuga-e-impact-frames',
  'atratores-estranhos-webgl',
];
const SERVER_SNAPSHOT = JSON.stringify(DEFAULT_SLUGS);

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

function getSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? SERVER_SNAPSHOT;
  } catch {
    return SERVER_SNAPSHOT;
  }
}

function getServerSnapshot(): string {
  return SERVER_SNAPSHOT;
}

function writeSnapshot(next: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  listeners.forEach((fn) => fn());
}

const CollectionContext = createContext<CollectionContextValue | null>(null);

export function CollectionProvider({ children }: { children: React.ReactNode }) {
  const rawSnapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  const savedSlugs = useMemo<string[]>(() => {
    try {
      const parsed = JSON.parse(rawSnapshot);
      if (Array.isArray(parsed)) {
        return parsed.filter((item): item is string => typeof item === 'string');
      }
    } catch {
      // Fallback to defaults if corrupted
    }
    return DEFAULT_SLUGS;
  }, [rawSnapshot]);

  const isSaved = useCallback((slug: string) => savedSlugs.includes(slug), [savedSlugs]);

  const toggleSaved = useCallback(
    (slug: string) => {
      const next = savedSlugs.includes(slug)
        ? savedSlugs.filter((item) => item !== slug)
        : [...savedSlugs, slug];
      writeSnapshot(next);
    },
    [savedSlugs]
  );

  const clearSaved = useCallback(() => {
    writeSnapshot([]);
  }, []);

  const value = useMemo(
    () => ({
      savedSlugs,
      isSaved,
      toggleSaved,
      clearSaved,
      drawerOpen,
      setDrawerOpen,
      cursorLabel,
      setCursorLabel,
    }),
    [savedSlugs, isSaved, toggleSaved, clearSaved, drawerOpen, cursorLabel]
  );

  return <CollectionContext.Provider value={value}>{children}</CollectionContext.Provider>;
}

export function useCollection() {
  const ctx = useContext(CollectionContext);
  if (!ctx) {
    throw new Error('useCollection must be used within CollectionProvider');
  }
  return ctx;
}

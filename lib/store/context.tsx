'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { AppState, Action, Roadmap } from '../types';
import { DATA_VERSION, PREDEFINED_ROADMAPS } from '@/data/data';
import { getInitialState, reducer } from './reducer';
import { STORAGE_KEY, VERSION_KEY, mergePredefinedWithSaved } from './helpers';
import { localDateStr } from '@/components/Metrics/helpers';
import { recordProblemCompletion } from './metrics';

// ─── Context ──────────────────────────────────────────────────────────────────

interface ContextValue {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<ContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, rawDispatch] = useReducer(reducer, getInitialState());
  const [hydrated, setHydrated] = React.useState(false);

  // ── 1. Load & merge on mount ────────────────────────────────────────────────
  useEffect(() => {
    let cancelled = false;

    queueMicrotask(() => {
      if (cancelled) return;

      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        const storedVersion = Number(localStorage.getItem(VERSION_KEY) ?? 0);

        if (stored) {
          const parsed = JSON.parse(stored) as AppState;
          const needsVersionMigration = storedVersion < DATA_VERSION;
          const hasMissingPredefinedRoadmap = PREDEFINED_ROADMAPS.some(
            roadmap => !parsed.roadmaps.some(savedRoadmap => savedRoadmap.id === roadmap.id)
          );

          if (needsVersionMigration || hasMissingPredefinedRoadmap) {
            // Merge fresh predefined data with saved progress
            console.debug(
              needsVersionMigration
                ? `[PrepTracker] Merging data v${storedVersion} → v${DATA_VERSION}`
                : '[PrepTracker] Adding missing predefined roadmaps'
            );
            const mergedRoadmaps = mergePredefinedWithSaved(parsed.roadmaps);
            const mergedState = { ...parsed, roadmaps: mergedRoadmaps };

            // Write merged state immediately — don't rely on debounced save
            localStorage.setItem(STORAGE_KEY, JSON.stringify(mergedState));
            if (needsVersionMigration) {
              localStorage.setItem(VERSION_KEY, String(DATA_VERSION));
            }

            rawDispatch({ type: 'LOAD_STATE', payload: mergedState });
          } else {
            rawDispatch({ type: 'LOAD_STATE', payload: parsed });
          }
        } else {
          // First-ever load — stamp version
          localStorage.setItem(VERSION_KEY, String(DATA_VERSION));
        }
      } catch (e) {
        console.error('Failed to load state:', e);
      }

      setHydrated(true);
    });

    return () => {
      cancelled = true;
    };
  }, [rawDispatch]);

  // ── 2. Wrapped dispatch — auto-tracks metrics ───────────────────────────────
  const dispatch = (action: Action) => {
    let nextAction = action;
    if (action.type === 'UPDATE_PROBLEM' && action.payload.updates.status !== undefined) {
      const roadmap = state.roadmaps.find(r => r.id === action.payload.roadmapId);
      const topic = roadmap?.topics.find(item => item.id === action.payload.topicId);
      const problem = topic?.subtopics
        .find(item => item.id === action.payload.subtopicId)?.problems
        .find(item => item.id === action.payload.problemId);
      const status = action.payload.updates.status;

      if (status === 'completed' && problem && problem.status !== 'completed') {
        const suppliedDate = action.payload.updates.completedAt;
        const parsedDate = suppliedDate ? new Date(suppliedDate) : new Date();
        const completedAt = Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate;
        const completedAtIso = completedAt.toISOString();
        nextAction = {
          ...action,
          payload: {
            ...action.payload,
            updates: { ...action.payload.updates, completedAt: completedAtIso },
          },
        };
        try {
          recordProblemCompletion(
            `${action.payload.roadmapId}:${action.payload.problemId}`,
            topic?.name ?? '',
            localDateStr(completedAt),
            true,
          );
        } catch (error) {
          console.error('Failed to record completed problem metrics:', error);
        }
      } else if (status !== 'completed' && problem?.status === 'completed') {
        const completedAt = problem.completedAt ? new Date(problem.completedAt) : null;
        if (completedAt && !Number.isNaN(completedAt.getTime())) {
          try {
            recordProblemCompletion(
              `${action.payload.roadmapId}:${action.payload.problemId}`,
              topic?.name ?? '',
              localDateStr(completedAt),
              false,
            );
          } catch (error) {
            console.error('Failed to update completed problem metrics:', error);
          }
        }
        nextAction = {
          ...action,
          payload: {
            ...action.payload,
            updates: { ...action.payload.updates, completedAt: undefined },
          },
        };
      }
    }

    rawDispatch(nextAction);
  };

  // ── 3. Debounced save ───────────────────────────────────────────────────────
  useEffect(() => {
    if (!hydrated) return;

    const timeoutId = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        console.error('Failed to save state:', e);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [state, hydrated]);

  // ── 4. Theme ────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    root.classList.toggle('dark', state.theme === 'dark');
    root.dataset.palette = state.accentPalette ?? 'electric';
    root.dataset.glassmorphism = state.glassmorphism ? 'on' : 'off';

    const themeColor = getComputedStyle(root).getPropertyValue('--bg-primary').trim();
    const themeColorMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColorMeta && themeColor) {
      themeColorMeta.content = themeColor;
    }
  }, [state.theme, state.accentPalette, state.glassmorphism, hydrated]);

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppState must be used within AppProvider');
  return ctx.state;
}

export function useAppDispatch() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppDispatch must be used within AppProvider');
  return ctx.dispatch;
}

export function useRoadmap(id: string): Roadmap | undefined {
  const { roadmaps } = useAppState();
  return roadmaps.find(r => r.id === id);
}

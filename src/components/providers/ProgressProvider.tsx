"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  DEFAULT_PROGRESS,
  MAX_HEARTS,
  type Instrument,
  type UserProgress,
} from "@/lib/types";

interface ProgressContextValue {
  progress: UserProgress;
  /** false until the first fetch from the mock backend resolves */
  ready: boolean;
  setInstrument: (instrument: Instrument) => void;
  completeLesson: (lessonId: string, xp: number) => void;
  loseHeart: () => void;
  refillHearts: () => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

// Mirror of the mock backend for static hosting (e.g. GitHub Pages),
// where /api/progress doesn't exist.
const STORAGE_KEY = "museme-progress";

function readLocal(): UserProgress | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT_PROGRESS, ...JSON.parse(raw) } : null;
  } catch {
    return null;
  }
}

function writeLocal(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    /* storage may be unavailable (private mode) — in-memory still works */
  }
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayISO(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(DEFAULT_PROGRESS);
  const [ready, setReady] = useState(false);
  // Serialize writes so rapid updates can't race each other.
  const saveQueue = useRef<Promise<unknown>>(Promise.resolve());

  useEffect(() => {
    let cancelled = false;
    fetch("/api/progress")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: UserProgress) => {
        if (!cancelled) setProgress(data);
      })
      .catch(() => {
        const local = readLocal();
        if (!cancelled && local) setProgress(local);
      })
      .finally(() => {
        if (!cancelled) setReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const save = useCallback((updater: (prev: UserProgress) => UserProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      writeLocal(next);
      saveQueue.current = saveQueue.current.then(() =>
        fetch("/api/progress", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(next),
        }).catch(() => {
          /* keep going in-memory if the mock backend is unreachable */
        })
      );
      return next;
    });
  }, []);

  const setInstrument = useCallback(
    (instrument: Instrument) => save((p) => ({ ...p, instrument })),
    [save]
  );

  const completeLesson = useCallback(
    (lessonId: string, xp: number) =>
      save((p) => {
        const today = todayISO();
        const alreadyDone = p.completedLessons.includes(lessonId);
        const streak =
          p.lastActiveDate === today
            ? p.streak
            : p.lastActiveDate === yesterdayISO()
              ? p.streak + 1
              : 1;
        return {
          ...p,
          xp: p.xp + (alreadyDone ? Math.ceil(xp / 2) : xp),
          streak,
          lastActiveDate: today,
          completedLessons: alreadyDone
            ? p.completedLessons
            : [...p.completedLessons, lessonId],
        };
      }),
    [save]
  );

  const loseHeart = useCallback(
    () => save((p) => ({ ...p, hearts: Math.max(0, p.hearts - 1) })),
    [save]
  );

  const refillHearts = useCallback(
    () => save((p) => ({ ...p, hearts: MAX_HEARTS })),
    [save]
  );

  const resetProgress = useCallback(
    () => save(() => ({ ...DEFAULT_PROGRESS })),
    [save]
  );

  return (
    <ProgressContext.Provider
      value={{
        progress,
        ready,
        setInstrument,
        completeLesson,
        loseHeart,
        refillHearts,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside <ProgressProvider>");
  return ctx;
}

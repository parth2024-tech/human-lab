"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import type { UserProgress } from "@/types/psychology";

type ThemeMode = "twilight" | "daylight";

interface LessonContextInfo {
  slug: string;
  title: string;
  pillarTitle?: string;
}

interface SpacedCardState {
  intervalDays: number;
  nextReviewAt: string;
  easeFactor: number;
}

interface LearningContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  progressMap: Record<string, UserProgress>;
  quoteNotes: Record<string, string>;
  spacedCards: Record<string, SpacedCardState>;
  markLessonProgress: (lessonId: string, depthReached: number) => void;
  toggleBookmark: (lessonId: string) => void;
  savePersonalNote: (lessonId: string, note: string) => void;
  savePredictionChoice: (lessonId: string, choiceId: string) => void;
  saveExperimentOutcome: (
    lessonId: string,
    outcome: "worked" | "partial" | "not_yet"
  ) => void;
  saveQuoteNote: (quoteId: string, note: string) => void;
  rateSpacedCard: (lessonId: string, rating: "hard" | "good" | "easy") => void;
  tutorOpen: boolean;
  setTutorOpen: (open: boolean) => void;
  lessonContext: LessonContextInfo | null;
  setLessonContext: (ctx: LessonContextInfo | null) => void;
  hydrated: boolean;
}

const LearningContext = createContext<LearningContextValue | null>(null);

const STORAGE_THEME_KEY = "human-psych-theme";
const STORAGE_PROGRESS_KEY = "human-psych-progress-v1";
const STORAGE_QUOTES_KEY = "human-psych-quote-notes-v1";
const STORAGE_SPACED_KEY = "human-psych-spaced-v1";

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("twilight");
  const [progressMap, setProgressMap] = useState<Record<string, UserProgress>>(
    {}
  );
  const [quoteNotes, setQuoteNotes] = useState<Record<string, string>>({});
  const [spacedCards, setSpacedCards] = useState<
    Record<string, SpacedCardState>
  >({});
  const [tutorOpen, setTutorOpen] = useState(false);
  const [lessonContext, setLessonContext] = useState<LessonContextInfo | null>(
    null
  );
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(
        STORAGE_THEME_KEY
      ) as ThemeMode | null;
      if (savedTheme === "daylight" || savedTheme === "twilight") {
        setTheme(savedTheme);
        document.documentElement.setAttribute(
          "data-theme",
          savedTheme === "daylight" ? "daylight" : ""
        );
      }
      const savedProgress = localStorage.getItem(STORAGE_PROGRESS_KEY);
      if (savedProgress) {
        setProgressMap(
          JSON.parse(savedProgress) as Record<string, UserProgress>
        );
      }
      const savedQuotes = localStorage.getItem(STORAGE_QUOTES_KEY);
      if (savedQuotes) {
        setQuoteNotes(JSON.parse(savedQuotes) as Record<string, string>);
      }
      const savedSpaced = localStorage.getItem(STORAGE_SPACED_KEY);
      if (savedSpaced) {
        setSpacedCards(
          JSON.parse(savedSpaced) as Record<string, SpacedCardState>
        );
      }
    } catch {
      // Ignore storage access errors
    } finally {
      setHydrated(true);
    }
  }, []);

  const persistProgress = useCallback(
    (next: Record<string, UserProgress>) => {
      setProgressMap(next);
      try {
        localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(next));
      } catch {
        // Ignore quota errors
      }
    },
    []
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "twilight" ? "daylight" : "twilight";
      document.documentElement.setAttribute(
        "data-theme",
        next === "daylight" ? "daylight" : ""
      );
      try {
        localStorage.setItem(STORAGE_THEME_KEY, next);
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const markLessonProgress = useCallback(
    (lessonId: string, depthReached: number) => {
      setProgressMap((prev) => {
        const existing = prev[lessonId];
        const now = new Date();
        const nextRecall = new Date(
          now.getTime() + 1000 * 60 * 60 * 24
        ).toISOString();
        const updated: Record<string, UserProgress> = {
          ...prev,
          [lessonId]: {
            lessonId,
            isBookmarked: existing?.isBookmarked ?? false,
            depthReached: Math.max(existing?.depthReached ?? 1, depthReached),
            lastViewedAt: now.toISOString(),
            nextRecallAt: existing?.nextRecallAt ?? nextRecall,
            personalNotes: existing?.personalNotes ?? "",
          },
        };
        try {
          localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(updated));
        } catch {
          // Ignore
        }
        return updated;
      });
    },
    []
  );

  const toggleBookmark = useCallback(
    (lessonId: string) => {
      const existing = progressMap[lessonId];
      const now = new Date().toISOString();
      persistProgress({
        ...progressMap,
        [lessonId]: {
          lessonId,
          isBookmarked: !(existing?.isBookmarked ?? false),
          depthReached: existing?.depthReached ?? 1,
          lastViewedAt: existing?.lastViewedAt ?? now,
          nextRecallAt: existing?.nextRecallAt ?? null,
          personalNotes: existing?.personalNotes ?? "",
        },
      });
    },
    [progressMap, persistProgress]
  );

  const savePersonalNote = useCallback(
    (lessonId: string, note: string) => {
      const existing = progressMap[lessonId];
      const now = new Date().toISOString();
      persistProgress({
        ...progressMap,
        [lessonId]: {
          lessonId,
          isBookmarked: existing?.isBookmarked ?? false,
          depthReached: existing?.depthReached ?? 1,
          lastViewedAt: existing?.lastViewedAt ?? now,
          nextRecallAt: existing?.nextRecallAt ?? null,
          personalNotes: note,
          predictionChoice: existing?.predictionChoice,
          experimentOutcome: existing?.experimentOutcome,
          masteryLevel: existing?.masteryLevel ?? "learning",
        },
      });
    },
    [progressMap, persistProgress]
  );

  const savePredictionChoice = useCallback(
    (lessonId: string, choiceId: string) => {
      const existing = progressMap[lessonId];
      const now = new Date().toISOString();
      persistProgress({
        ...progressMap,
        [lessonId]: {
          lessonId,
          isBookmarked: existing?.isBookmarked ?? false,
          depthReached: existing?.depthReached ?? 1,
          lastViewedAt: existing?.lastViewedAt ?? now,
          nextRecallAt: existing?.nextRecallAt ?? null,
          personalNotes: existing?.personalNotes ?? "",
          predictionChoice: choiceId,
          experimentOutcome: existing?.experimentOutcome,
          masteryLevel: existing?.masteryLevel ?? "learning",
        },
      });
    },
    [progressMap, persistProgress]
  );

  const saveExperimentOutcome = useCallback(
    (lessonId: string, outcome: "worked" | "partial" | "not_yet") => {
      const existing = progressMap[lessonId];
      const now = new Date().toISOString();
      persistProgress({
        ...progressMap,
        [lessonId]: {
          lessonId,
          isBookmarked: existing?.isBookmarked ?? false,
          depthReached: Math.max(existing?.depthReached ?? 1, 4),
          lastViewedAt: existing?.lastViewedAt ?? now,
          nextRecallAt: existing?.nextRecallAt ?? null,
          personalNotes: existing?.personalNotes ?? "",
          predictionChoice: existing?.predictionChoice,
          experimentOutcome: outcome,
          masteryLevel: outcome === "worked" ? "can_teach" : "understood",
        },
      });
    },
    [progressMap, persistProgress]
  );

  const saveQuoteNote = useCallback((quoteId: string, note: string) => {
    setQuoteNotes((prev) => {
      const next = { ...prev, [quoteId]: note };
      try {
        localStorage.setItem(STORAGE_QUOTES_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const rateSpacedCard = useCallback(
    (lessonId: string, rating: "hard" | "good" | "easy") => {
      setSpacedCards((prev) => {
        const cur = prev[lessonId] ?? {
          intervalDays: 1,
          easeFactor: 2.5,
          nextReviewAt: new Date().toISOString(),
        };
        const easeDelta =
          rating === "hard" ? -0.2 : rating === "easy" ? 0.15 : 0;
        const nextEase = Math.max(1.3, cur.easeFactor + easeDelta);
        const nextInterval =
          rating === "hard"
            ? 1
            : rating === "good"
            ? Math.max(2, Math.round(cur.intervalDays * nextEase))
            : Math.max(4, Math.round(cur.intervalDays * nextEase * 1.3));
        const nextReview = new Date(
          Date.now() + nextInterval * 24 * 60 * 60 * 1000
        ).toISOString();

        const next = {
          ...prev,
          [lessonId]: {
            intervalDays: nextInterval,
            easeFactor: nextEase,
            nextReviewAt: nextReview,
          },
        };
        try {
          localStorage.setItem(STORAGE_SPACED_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });
    },
    []
  );

  return (
    <LearningContext.Provider
      value={{
        theme,
        toggleTheme,
        progressMap,
        quoteNotes,
        spacedCards,
        markLessonProgress,
        toggleBookmark,
        savePersonalNote,
        savePredictionChoice,
        saveExperimentOutcome,
        saveQuoteNote,
        rateSpacedCard,
        tutorOpen,
        setTutorOpen,
        lessonContext,
        setLessonContext,
        hydrated,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error("useLearning must be used inside LearningProvider");
  }
  return ctx;
}

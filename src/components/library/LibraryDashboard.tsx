"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bookmark,
  Clock,
  ArrowRight,
  Sparkles,
  Brain,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import type { Lesson, Pillar } from "@/types/psychology";
import { useLearning } from "@/components/providers/LearningProvider";
import {
  BREATH_EASE,
  cn,
  getAccentStyles,
  getEvidenceMeta,
} from "@/lib/utils";

const DAILY_MOMENTS = [
  {
    question: "Why do you turn down the car music when looking for a street address?",
    answer:
      "Your prefrontal cortex shares a single attentional bandwidth across vision and hearing. Lowering music frees working-memory slots so visual search can lock onto street signs.",
  },
  {
    question: "Why do you walk into a room and instantly forget why you came in?",
    answer:
      "The 'Doorway Effect': walking through a boundary signals your hippocampus to archive the previous room's context and load a fresh event model.",
  },
  {
    question: "Why do you feel phantom phone vibrations in your pocket?",
    answer:
      "Your somatosensory cortex is on high-alert for social reward cues, causing normal muscle twitches or fabric friction to be misclassified as a notification.",
  },
  {
    question: "Why does a song get stuck in your head right when you're tired?",
    answer:
      "Fatigued executive control lets the phonological loop (auditory working memory) replay a catchy, unresolved musical phrase on autopilot.",
  },
  {
    question: "Why do you yawn immediately after seeing someone else yawn?",
    answer:
      "Mirror-neuron and social-empathy circuits automatically echo state-shifts—contagious yawning is strongest among people you feel close to.",
  },
  {
    question: "Why does food taste blander when you're stressed or rushed?",
    answer:
      "Sympathetic arousal shifts blood flow away from saliva and gut motility, dulling taste-receptor sensitivity.",
  },
  {
    question: "Why do you suddenly remember embarrassing things right before sleep?",
    answer:
      "With external tasks gone, the Default Mode Network runs autobiographical replay while fatigued prefrontal inhibition struggles to gate out social cringe.",
  },
];

interface LibraryDashboardProps {
  pillars: Pillar[];
  lessons: Lesson[];
}

export function LibraryDashboard({ pillars, lessons }: LibraryDashboardProps) {
  const { progressMap, toggleBookmark, hydrated } = useLearning();
  const [selectedPillar, setSelectedPillar] = useState<string>("all");
  const [filterMode, setFilterMode] = useState<"all" | "bookmarked" | "recent">(
    "all"
  );
  const [recallAnswer, setRecallAnswer] = useState<string | null>(null);
  const [dailyRevealed, setDailyRevealed] = useState(false);

  const dailyMoment = useMemo(() => {
    const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
    return DAILY_MOMENTS[dayIndex % DAILY_MOMENTS.length]!;
  }, []);

  const pillarById = useMemo(
    () => new Map(pillars.map((p) => [p.id, p])),
    [pillars]
  );

  // Pick a previously viewed lesson for the 15-Second Scenario Recall card
  const recallCandidate = useMemo(() => {
    if (!hydrated) return null;
    const viewedIds = Object.values(progressMap)
      .sort(
        (a, b) =>
          new Date(b.lastViewedAt).getTime() -
          new Date(a.lastViewedAt).getTime()
      )
      .map((p) => p.lessonId);

    for (const id of viewedIds) {
      const lesson = lessons.find((l) => l.id === id);
      if (lesson && lesson.scenarios.length > 0) {
        return { lesson, scenario: lesson.scenarios[0]! };
      }
    }
    return null;
  }, [hydrated, progressMap, lessons]);

  const filteredLessons = useMemo(() => {
    return lessons.filter((lesson) => {
      if (selectedPillar !== "all" && lesson.pillarId !== selectedPillar) {
        return false;
      }
      if (filterMode === "bookmarked") {
        return Boolean(progressMap[lesson.id]?.isBookmarked);
      }
      if (filterMode === "recent") {
        return Boolean(progressMap[lesson.id]?.lastViewedAt);
      }
      return true;
    });
  }, [lessons, selectedPillar, filterMode, progressMap]);

  // Group by pillar to respect Miller's Law (3-5 items per group)
  const groupedSections = useMemo(() => {
    if (selectedPillar !== "all") {
      const pillar = pillarById.get(selectedPillar);
      return pillar
        ? [{ pillar, items: filteredLessons }]
        : [];
    }
    return pillars
      .map((pillar) => ({
        pillar,
        items: filteredLessons.filter((l) => l.pillarId === pillar.id),
      }))
      .filter((g) => g.items.length > 0);
  }, [pillars, pillarById, selectedPillar, filteredLessons]);

  const exploredCount = Object.keys(progressMap).length;

  return (
    <div className="space-y-10">
      {/* Intro Header */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--accent-cognitive)]">
            <Brain className="h-3.5 w-3.5" />
            LIVED INTUITION ENGINE
          </span>
          {hydrated && exploredCount > 0 && (
            <span className="font-mono text-xs text-[var(--text-secondary)]">
              {exploredCount} / {lessons.length} pathways explored
            </span>
          )}
        </div>

        <h1 className="font-narrative text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Why your brain &amp; body do weird things—decoded.
        </h1>

        <p className="prose-ergonomic text-base text-[var(--text-secondary)]">
          No dry textbooks. Every topic starts with a moment you&apos;ve
          actually lived through—2 AM cringe, doomscrolling, text anxiety, or
          freezing mid-sentence—and shows what&apos;s happening under the hood.
        </p>
      </section>

      {/* Daily "Why Did I Do That?" 60-Second Moment */}
      <section className="rounded-xl border border-[var(--accent-cognitive)]/30 bg-[var(--bg-surface)] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-cognitive)]">
            Daily 60-Second Moment · Why Did I Do That?
          </span>
          <button
            type="button"
            onClick={() => setDailyRevealed((r) => !r)}
            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--text-primary)] hover:border-[var(--border-hover)] cursor-pointer"
          >
            {dailyRevealed ? "Hide Explanation" : "Reveal Why"}
          </button>
        </div>
        <p className="font-narrative text-base text-[var(--text-primary)]">
          {dailyMoment.question}
        </p>
        {dailyRevealed && (
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] border-t border-[var(--border-subtle)] pt-3">
            {dailyMoment.answer}
          </p>
        )}
      </section>

      {/* 15-Second Scenario Recall Card (only when user has explored >= 1 lesson) */}
      {recallCandidate && (
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: BREATH_EASE }}
          className="rounded-xl border border-[var(--accent-insight)]/30 bg-[var(--bg-surface)] p-5 sm:p-6"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[var(--accent-insight)]" />
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-insight)]">
                15-Second Scenario Recall
              </span>
            </div>
            <Link
              href={`/lessons/${recallCandidate.lesson.slug}`}
              className="font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              From: {recallCandidate.lesson.title} →
            </Link>
          </div>

          <p className="prose-ergonomic font-narrative text-lg text-[var(--text-primary)]">
            {recallCandidate.scenario.dilemma}
          </p>

          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {recallCandidate.scenario.options.map((opt) => {
              const isSelected = recallAnswer === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRecallAnswer(opt.id)}
                  className={cn(
                    "rounded-lg border p-3.5 text-left text-sm transition-all duration-200 cursor-pointer",
                    isSelected
                      ? opt.isCorrect
                        ? "border-[var(--accent-somatic)] bg-[var(--accent-somatic)]/12 text-[var(--text-primary)]"
                        : "border-[var(--accent-limbic)] bg-[var(--accent-limbic)]/12 text-[var(--text-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                  )}
                >
                  <p>{opt.text}</p>
                  {isSelected && (
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {opt.explanation}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {recallAnswer && (
            <button
              type="button"
              onClick={() => setRecallAnswer(null)}
              className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" /> Reset recall
            </button>
          )}
        </motion.section>
      )}

      {/* Pillar & Personal Tracking Filters */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex w-full gap-2 overflow-x-auto no-scrollbar pb-1 sm:w-auto sm:flex-wrap sm:overflow-visible sm:pb-0">
            <button
              type="button"
              onClick={() => setSelectedPillar("all")}
              className={cn(
                "shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                selectedPillar === "all"
                  ? "border-[var(--accent-cognitive)]/40 bg-[var(--accent-cognitive)]/12 text-[var(--text-primary)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              All 6 Pillars
            </button>
            {pillars.map((pillar) => {
              const accent = getAccentStyles(pillar.accentToken);
              const active = selectedPillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedPillar(pillar.id)}
                  className={cn(
                    "flex shrink-0 items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                    active
                      ? `${accent.border} ${accent.bg} text-[var(--text-primary)]`
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  <span className={cn("h-2 w-2 rounded-full", accent.dot)} />
                  <span>{pillar.title}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
            {(
              [
                { id: "all", label: "All" },
                { id: "bookmarked", label: "Saved" },
                { id: "recent", label: "Explored" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterMode(tab.id)}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                  filterMode === tab.id
                    ? "bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grouped Lessons by Pillar */}
      {groupedSections.length === 0 ? (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center">
          <p className="text-sm text-[var(--text-secondary)]">
            No lessons match this filter yet. Explore a topic or clear your
            filter to see the full library.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {groupedSections.map(({ pillar, items }) => {
            const accent = getAccentStyles(pillar.accentToken);
            return (
              <section key={pillar.id} className="space-y-4">
                <div className="flex flex-col gap-1 border-b border-[var(--border-subtle)] pb-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={cn("h-2.5 w-2.5 rounded-full", accent.dot)}
                      />
                      <h2 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                        {pillar.title}
                      </h2>
                    </div>
                    <p className="mt-1 max-w-2xl text-sm text-[var(--text-secondary)]">
                      {pillar.description}
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((lesson, idx) => {
                    const evidence = getEvidenceMeta(lesson.evidenceTier);
                    const progress = progressMap[lesson.id];
                    const isSaved = Boolean(progress?.isBookmarked);
                    const depth = progress?.depthReached ?? 0;

                    return (
                      <motion.article
                        key={lesson.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.38,
                          delay: idx * 0.05,
                          ease: BREATH_EASE,
                        }}
                        className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors duration-200 hover:border-[var(--border-hover)] hover:bg-[var(--bg-elevated)]/40"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={cn(
                                "rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium tracking-wide",
                                evidence.colorClass
                              )}
                            >
                              {evidence.label}
                            </span>

                            <button
                              type="button"
                              onClick={() => toggleBookmark(lesson.id)}
                              aria-label={
                                isSaved ? "Remove bookmark" : "Bookmark lesson"
                              }
                              className={cn(
                                "rounded-md p-1.5 transition-colors cursor-pointer",
                                isSaved
                                  ? "text-[var(--accent-insight)]"
                                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                              )}
                            >
                              <Bookmark
                                className="h-4 w-4"
                                fill={isSaved ? "currentColor" : "none"}
                              />
                            </button>
                          </div>

                          <Link
                            href={`/lessons/${lesson.slug}`}
                            className="block space-y-2"
                          >
                            <h3 className="text-lg font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-cognitive)] transition-colors">
                              {lesson.title}
                            </h3>
                            <p className="font-narrative text-[15px] leading-relaxed text-[var(--text-secondary)]">
                              {lesson.curiosityHook}
                            </p>
                          </Link>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5">
                          <div className="flex items-center gap-3 font-mono text-xs text-[var(--text-secondary)]">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" />
                              {lesson.readingMinutes}m
                            </span>
                            {depth > 0 && (
                              <span className="inline-flex items-center gap-1 text-[var(--accent-somatic)]">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Stage {depth}/5
                              </span>
                            )}
                          </div>

                          <Link
                            href={`/lessons/${lesson.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-cognitive)] transition-transform group-hover:translate-x-0.5"
                          >
                            Explore <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

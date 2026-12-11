"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ArrowRight,
  GitMerge,
  RotateCw,
  Layers,
  Route,
} from "lucide-react";
import type {
  BookHub,
  CrossBookBridge,
  Lesson,
  LessonConnection,
} from "@/types/psychology";
import { useLearning } from "@/components/providers/LearningProvider";
import { cn } from "@/lib/utils";

interface BooksHubClientProps {
  books: BookHub[];
  bridges: CrossBookBridge[];
  lessons: Lesson[];
  connections: LessonConnection[];
}

function findShortestPathBFS(
  startId: string,
  targetId: string,
  connections: LessonConnection[]
): string[] {
  if (!startId || !targetId) return [];
  if (startId === targetId) return [startId];
  const adj = new Map<string, string[]>();
  for (const c of connections) {
    if (!adj.has(c.sourceLessonId)) adj.set(c.sourceLessonId, []);
    if (!adj.has(c.targetLessonId)) adj.set(c.targetLessonId, []);
    adj.get(c.sourceLessonId)!.push(c.targetLessonId);
    adj.get(c.targetLessonId)!.push(c.sourceLessonId);
  }
  const queue: string[][] = [[startId]];
  const visited = new Set<string>([startId]);
  while (queue.length > 0) {
    const path = queue.shift()!;
    const last = path[path.length - 1]!;
    for (const neighbor of adj.get(last) ?? []) {
      if (neighbor === targetId) return [...path, neighbor];
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push([...path, neighbor]);
      }
    }
  }
  return [];
}

export function BooksHubClient({
  books,
  bridges,
  lessons,
  connections,
}: BooksHubClientProps) {
  const { progressMap, spacedCards, rateSpacedCard, hydrated } = useLearning();
  const [activeTab, setActiveTab] = useState<
    "books" | "bridges" | "recall" | "paths"
  >("books");
  const [deckIdx, setDeckIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [pathStartId, setPathStartId] = useState(lessons[0]?.id ?? "");
  const [pathTargetId, setPathTargetId] = useState(
    lessons[4]?.id ?? lessons[1]?.id ?? ""
  );
  const [activePath, setActivePath] = useState<string[]>([]);

  const lessonById = useMemo(
    () => new Map(lessons.map((l) => [l.id, l])),
    [lessons]
  );

  const exploredLessons = useMemo(() => {
    if (!hydrated) return lessons.slice(0, 4);
    const explored = lessons.filter((l) => Boolean(progressMap[l.id]));
    return explored.length > 0 ? explored : lessons.slice(0, 4);
  }, [hydrated, lessons, progressMap]);

  const currentCard = exploredLessons[deckIdx % exploredLessons.length];
  const cardSchedule = currentCard ? spacedCards[currentCard.id] : undefined;

  const handleRate = (rating: "hard" | "good" | "easy") => {
    if (!currentCard) return;
    rateSpacedCard(currentCard.id, rating);
    setFlipped(false);
    setDeckIdx((i) => (i + 1) % exploredLessons.length);
  };

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--accent-cognitive)]">
            <BookOpen className="h-3.5 w-3.5" />
            BOOK HUBS &amp; SYNTHESIS
          </div>
          <h1 className="font-narrative text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Turn Books Into an Interconnected Second Brain
          </h1>
          <p className="prose-ergonomic text-sm text-[var(--text-secondary)]">
            One-page visual cheat sheets, cross-author bridges, attributed quote
            vaults, and spaced-recall flip cards.
          </p>
        </div>

        <div className="flex w-full items-center gap-1 overflow-x-auto no-scrollbar rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 sm:w-auto">
          {(
            [
              { id: "books", label: "Book Hubs", icon: BookOpen },
              { id: "bridges", label: "Connect Two Books", icon: GitMerge },
              { id: "paths", label: "Topic Paths", icon: Route },
              { id: "recall", label: "Spaced Recall", icon: Layers },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium transition-colors cursor-pointer min-h-[38px]",
                  activeTab === t.id
                    ? "bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* TAB 1: BOOK HUBS */}
      {activeTab === "books" && (
        <div className="grid gap-5 md:grid-cols-2">
          {books.map((book) => (
            <article
              key={book.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--accent-insight)]">
                  <span>{book.pillar_focus}</span>
                  <span>{book.year}</span>
                </div>
                <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                  {book.title}
                </h2>
                <p className="font-mono text-xs text-[var(--text-secondary)]">
                  {book.author} · {book.related_lesson_slugs.length} linked
                  lessons
                </p>
                <p className="font-narrative text-sm leading-relaxed text-[var(--text-secondary)]">
                  {book.core_thesis}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                  {book.cheat_sheet.length}-section cheat sheet &amp; quote
                  vault
                </span>
                <Link
                  href={`/books/${book.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-cognitive)] hover:underline"
                >
                  Open Cheat Sheet <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* TAB 2: CONNECT TWO BOOKS */}
      {activeTab === "bridges" && (
        <div className="grid gap-5 md:grid-cols-2">
          {bridges.map((b) => {
            const bookA = books.find((x) => x.slug === b.book_a_slug);
            const bookB = books.find((x) => x.slug === b.book_b_slug);
            return (
              <div
                key={b.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--accent-insight)]">
                  <span>{bookA?.author ?? b.book_a_slug}</span>
                  <span>×</span>
                  <span>{bookB?.author ?? b.book_b_slug}</span>
                </div>
                <h3 className="font-narrative text-lg text-[var(--text-primary)]">
                  {b.question}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {b.synthesis}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {b.linked_lesson_slugs.map((slug) => {
                    const lesson = lessons.find((l) => l.slug === slug);
                    return (
                      <Link
                        key={slug}
                        href={`/lessons/${slug}`}
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs text-[var(--accent-cognitive)] hover:border-[var(--border-hover)]"
                      >
                        {lesson?.title ?? slug}{" "}
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 4: TOPIC PATHS (moved from Neural Map) */}
      {activeTab === "paths" && (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-5">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              Topic Path Finder
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Pick any two topics to see the shortest chain of how one triggers
              or regulates the other.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={pathStartId}
              onChange={(e) => setPathStartId(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-primary)] sm:w-auto sm:max-w-[260px]"
            >
              {lessons.map((l) => (
                <option key={l.id} value={l.id}>
                  Start: {l.title}
                </option>
              ))}
            </select>

            <select
              value={pathTargetId}
              onChange={(e) => setPathTargetId(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-primary)] sm:w-auto sm:max-w-[260px]"
            >
              {lessons.map((l) => (
                <option key={l.id} value={l.id}>
                  Target: {l.title}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() =>
                setActivePath(
                  findShortestPathBFS(pathStartId, pathTargetId, connections)
                )
              }
              className="rounded-lg bg-[var(--accent-cognitive)] px-4 py-2 text-xs font-semibold text-[#111318] hover:opacity-90 cursor-pointer"
            >
              Find Chain
            </button>
          </div>

          {activePath.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--border-subtle)] text-xs">
              {activePath.map((id, i) => (
                <React.Fragment key={id}>
                  <Link
                    href={`/lessons/${lessonById.get(id)?.slug ?? ""}`}
                    className="rounded-md bg-[var(--bg-elevated)] px-3 py-1.5 text-[var(--text-primary)] hover:text-[var(--accent-cognitive)]"
                  >
                    {lessonById.get(id)?.title}
                  </Link>
                  {i < activePath.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-insight)]" />
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: SPACED RECALL DECK */}
      {activeTab === "recall" && currentCard && (
        <div className="mx-auto max-w-2xl space-y-5">
          <div className="flex items-center justify-between font-mono text-xs text-[var(--text-secondary)]">
            <span>
              Card {(deckIdx % exploredLessons.length) + 1} of{" "}
              {exploredLessons.length}
            </span>
            {cardSchedule && (
              <span className="text-[var(--accent-somatic)]">
                Next review in {cardSchedule.intervalDays} day(s)
              </span>
            )}
          </div>

          <div
            onClick={() => setFlipped((f) => !f)}
            className="min-h-[240px] cursor-pointer rounded-xl border border-[var(--accent-cognitive)]/35 bg-[var(--bg-surface)] p-6 flex flex-col justify-between transition-colors hover:border-[var(--accent-cognitive)]"
          >
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[var(--accent-cognitive)]">
              <span>{flipped ? "Core Mechanism" : "Recall Trigger"}</span>
              <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                <RotateCw className="h-3.5 w-3.5" /> Click to flip
              </span>
            </div>

            {!flipped ? (
              <div className="my-auto py-4 space-y-2">
                <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                  {currentCard.title}
                </h3>
                <p className="font-narrative text-base text-[var(--text-secondary)]">
                  {currentCard.curiosityHook}
                </p>
              </div>
            ) : (
              <div className="my-auto py-4 space-y-3">
                <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                  {currentCard.coreExplanation.psychologicalMechanism.summary}
                </p>
                <div className="rounded-md bg-[var(--bg-elevated)] p-3 font-mono text-xs text-[var(--accent-insight)]">
                  {currentCard.coreExplanation.biologicalTrigger.circuit}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-center gap-3">
            {(
              [
                { id: "hard", label: "Hard (1d)" },
                { id: "good", label: "Good" },
                { id: "easy", label: "Easy" },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => handleRate(btn.id)}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-elevated)] cursor-pointer"
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

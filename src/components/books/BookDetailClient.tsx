"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Quote, Printer } from "lucide-react";
import type { BookHub, Lesson } from "@/types/psychology";
import { useLearning } from "@/components/providers/LearningProvider";

interface BookDetailClientProps {
  book: BookHub;
  relatedLessons: Lesson[];
}

export function BookDetailClient({
  book,
  relatedLessons,
}: BookDetailClientProps) {
  const { quoteNotes, saveQuoteNote } = useLearning();
  const [savedId, setSavedId] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-4xl space-y-10 pb-14">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/books"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Books
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)] cursor-pointer print:hidden"
        >
          <Printer className="h-3.5 w-3.5" /> Print Cheat Sheet
        </button>
      </div>

      {/* Header */}
      <header className="space-y-3 border-b border-[var(--border-subtle)] pb-6">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent-insight)]">
          <BookOpen className="h-3.5 w-3.5" />
          {book.author} · {book.year} · {book.pillar_focus}
        </div>
        <h1 className="font-narrative text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
          {book.title}
        </h1>
        <p className="prose-ergonomic text-base leading-relaxed text-[var(--text-secondary)]">
          {book.core_thesis}
        </p>
      </header>

      {/* One-Page Visual Cheat Sheet */}
      <section className="space-y-4">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-cognitive)]">
          One-Page Visual Cheat Sheet
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {book.cheat_sheet.map((item) => (
            <div
              key={item.section}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-2.5"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-insight)]">
                {item.section}
              </span>
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                {item.key_idea}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                <strong>Mechanism:</strong> {item.mechanism}
              </p>
              <div className="rounded-md bg-[var(--bg-elevated)]/70 p-2.5 text-xs text-[var(--accent-somatic)]">
                <strong>Takeaway:</strong> {item.everyday_takeaway}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Linked Lessons */}
      <section className="space-y-4">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-somatic)]">
          Interactive Lessons From This Book ({relatedLessons.length})
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {relatedLessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/lessons/${lesson.slug}`}
              className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 hover:border-[var(--border-hover)]"
            >
              <div className="space-y-1">
                <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-cognitive)]">
                  {lesson.title}
                </div>
                <div className="font-mono text-[11px] text-[var(--text-secondary)]">
                  {lesson.readingMinutes}m · 5-Stage Story Loop
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[var(--accent-cognitive)]" />
            </Link>
          ))}
        </div>
      </section>

      {/* Attributed Quote Vault */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-insight)]">
          <Quote className="h-3.5 w-3.5" />
          Attributed Quote Vault (&lt;40 words each)
        </div>
        <div className="space-y-4">
          {book.quotes.map((q) => (
            <div
              key={q.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3"
            >
              <blockquote className="font-narrative text-base italic text-[var(--text-primary)]">
                &ldquo;{q.text}&rdquo;
              </blockquote>
              <div className="font-mono text-[11px] text-[var(--text-secondary)]">
                — {book.author}, <em>{book.title}</em> ({q.chapter} ·{" "}
                {q.page_or_context})
              </div>
              <div className="space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
                <div className="flex items-center justify-between">
                  <label className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-cognitive)]">
                    In My Own Words
                  </label>
                  {savedId === q.id && (
                    <span className="font-mono text-[10px] text-[var(--accent-somatic)]">
                      Saved
                    </span>
                  )}
                </div>
                <textarea
                  rows={2}
                  value={quoteNotes[q.id] ?? ""}
                  onChange={(e) => {
                    saveQuoteNote(q.id, e.target.value);
                    setSavedId(q.id);
                  }}
                  placeholder="Translate this idea into your own plain English..."
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-cognitive)] focus:outline-none"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

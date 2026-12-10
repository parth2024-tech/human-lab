"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FileUp,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import type { Lesson, Pillar } from "@/types/psychology";
import { cn } from "@/lib/utils";

interface StudioWorkspaceProps {
  pillars: Pillar[];
}

interface IngestResult {
  chunks: Array<{ index: number; content: string; tokenEstimate: number }>;
  draftLesson: Lesson;
  claimChecks: Array<{
    claim: string;
    status: "grounded" | "external_verify";
    sourceChunk: number | null;
  }>;
}

export function StudioWorkspace({ pillars }: StudioWorkspaceProps) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [pillarId, setPillarId] = useState(
    pillars[0]?.id ?? "pillar-neural-engine"
  );
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [ingesting, setIngesting] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [result, setResult] = useState<IngestResult | null>(null);
  const [editedDraft, setEditedDraft] = useState<Lesson | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleIngest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIngesting(true);

    try {
      const formData = new FormData();
      formData.append("title", title.trim() || "Untitled Study Note");
      formData.append("pillarId", pillarId);
      formData.append("notes", notes);
      if (file) {
        formData.append("file", file);
      }

      const res = await fetch("/api/studio/ingest", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        throw new Error(err.error ?? "Ingestion failed");
      }

      const data = (await res.json()) as IngestResult;
      setResult(data);
      setEditedDraft(data.draftLesson);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ingestion failed");
    } finally {
      setIngesting(false);
    }
  };

  const handlePublish = async () => {
    if (!editedDraft) return;
    setPublishing(true);
    try {
      const res = await fetch("/api/studio/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editedDraft),
      });
      if (!res.ok) throw new Error("Publish failed");
      const data = (await res.json()) as { lesson: Lesson };
      router.push(`/lessons/${data.lesson.slug}`);
    } catch {
      setError("Failed to publish lesson.");
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--accent-insight)]">
          <FileUp className="h-3.5 w-3.5" />
          CONTENT &amp; NOTES LESSON STUDIO
        </div>
        <h1 className="font-narrative text-3xl font-medium tracking-tight text-[var(--text-primary)]">
          Turn Raw Notes or PDFs into 5-Stage Story Lessons
        </h1>
        <p className="prose-ergonomic text-sm text-[var(--text-secondary)]">
          Upload a Markdown file, PDF, or paste study notes. The pipeline
          chunks text (~700 tokens), indexes embeddings for pgvector, and
          enforces a Verification Gate before publishing.
        </p>
      </header>

      <form
        onSubmit={handleIngest}
        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="font-mono text-xs text-[var(--text-secondary)]">
              Lesson Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Why Sleep Deprivation Amplifies Threat"
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent-cognitive)] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-mono text-xs text-[var(--text-secondary)]">
              Target Pillar
            </label>
            <select
              value={pillarId}
              onChange={(e) => setPillarId(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent-cognitive)] focus:outline-none"
            >
              {pillars.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="font-mono text-xs text-[var(--text-secondary)]">
            Upload PDF / Markdown / Text (Optional)
          </label>
          <input
            type="file"
            accept=".pdf,.md,.txt"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="block w-full text-xs text-[var(--text-secondary)] file:mr-4 file:rounded-lg file:border file:border-[var(--border-subtle)] file:bg-[var(--bg-elevated)] file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-[var(--text-primary)] hover:file:border-[var(--border-hover)]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="font-mono text-xs text-[var(--text-secondary)]">
            Study Notes or Article Excerpt
          </label>
          <textarea
            rows={5}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Paste lecture notes, a paper abstract, or personal observations..."
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-cognitive)] focus:outline-none"
          />
        </div>

        {error && (
          <p className="text-xs text-[var(--accent-limbic)]">{error}</p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={ingesting}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-cognitive)] px-5 py-2.5 text-sm font-medium text-[#111318] hover:opacity-90 disabled:opacity-50 cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            {ingesting
              ? "Chunking & Generating Draft..."
              : "Generate 5-Stage Draft"}
          </button>
        </div>
      </form>

      {/* Verification Gate & Preview Editor */}
      {result && editedDraft && (
        <section className="space-y-6 rounded-xl border border-[var(--accent-insight)]/30 bg-[var(--bg-surface)] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
            <div>
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                Verification Gate &amp; Draft Editor
              </h2>
              <p className="font-mono text-xs text-[var(--text-secondary)]">
                {result.chunks.length} semantic chunk(s) indexed · Review
                citation flags before publishing
              </p>
            </div>

            <button
              type="button"
              onClick={handlePublish}
              disabled={publishing}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-somatic)] px-4 py-2 text-sm font-medium text-[#111318] hover:opacity-90 disabled:opacity-50 cursor-pointer"
            >
              {publishing ? "Publishing..." : "Publish to Library"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Claim Verification List */}
          <div className="space-y-2.5">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
              Claim Grounding Audit
            </span>
            {result.claimChecks.map((chk, idx) => (
              <div
                key={idx}
                className={cn(
                  "flex items-start gap-3 rounded-lg border p-3.5 text-xs",
                  chk.status === "grounded"
                    ? "border-[var(--accent-somatic)]/30 bg-[var(--accent-somatic)]/8"
                    : "border-[var(--accent-insight)]/35 bg-[var(--accent-insight)]/10"
                )}
              >
                {chk.status === "grounded" ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-somatic)] mt-0.5" />
                ) : (
                  <AlertTriangle className="h-4 w-4 shrink-0 text-[var(--accent-insight)] mt-0.5" />
                )}
                <div className="space-y-1">
                  <span className="font-mono text-[10px] uppercase">
                    {chk.status === "grounded"
                      ? `Verified · Source Chunk #${chk.sourceChunk}`
                      : "External Context — Verify Citation"}
                  </span>
                  <p className="text-[var(--text-primary)]">{chk.claim}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Editable Draft Fields */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="font-mono text-xs text-[var(--text-secondary)]">
                Curiosity Hook
              </label>
              <textarea
                rows={2}
                value={editedDraft.curiosityHook}
                onChange={(e) =>
                  setEditedDraft({
                    ...editedDraft,
                    curiosityHook: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--text-primary)]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-mono text-xs text-[var(--text-secondary)]">
                Stage 1 · Story Scene
              </label>
              <textarea
                rows={3}
                value={editedDraft.storyStage.scene}
                onChange={(e) =>
                  setEditedDraft({
                    ...editedDraft,
                    storyStage: {
                      ...editedDraft.storyStage,
                      scene: e.target.value,
                    },
                  })
                }
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--text-primary)]"
              />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

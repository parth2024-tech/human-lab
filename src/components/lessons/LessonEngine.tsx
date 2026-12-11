"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  FlaskConical,
  Lightbulb,
  Microscope,
  NotebookPen,
  Users,
} from "lucide-react";
import type {
  Lesson,
  Pillar,
  RelationType,
} from "@/types/psychology";
import { useLearning } from "@/components/providers/LearningProvider";
import {
  BREATH_EASE,
  cn,
  getAccentStyles,
  getEvidenceMeta,
  getLessonEvidenceLevel,
  getLessonMicroExperiment,
  isClinicalLesson,
  getLessonIllusion,
  getLessonResearcherCards,
  getLessonExpertDebate,
} from "@/lib/utils";
import { extractGlossaryTerms } from "@/lib/glossary";
import type { VerifiedCitation } from "@/lib/citations";
import { VisualExperimentCard } from "@/components/lessons/VisualExperimentCard";
import { BrainIllusionWidget } from "@/components/lessons/BrainIllusionWidget";

interface ConnectedLessonItem {
  lesson: Lesson;
  relationType: RelationType;
}

interface LessonEngineProps {
  lesson: Lesson;
  pillar: Pillar | undefined;
  connections: ConnectedLessonItem[];
}

export function LessonEngine({
  lesson,
  pillar,
  connections,
}: LessonEngineProps) {
  const {
    progressMap,
    markLessonProgress,
    toggleBookmark,
    savePersonalNote,
    savePredictionChoice,
    saveExperimentOutcome,
    setLessonContext,
  } = useLearning();

  const savedProgress = progressMap[lesson.id];
  const [unlockedStage, setUnlockedStage] = useState<number>(1);
  const [selectedHookOption, setSelectedHookOption] = useState<string | null>(
    null
  );
  const [activeDepthTab, setActiveDepthTab] = useState<
    "hood" | "mirrors" | "evidence"
  >("hood");
  const [activeMirrorTab, setActiveMirrorTab] = useState<
    "relationships" | "collegeOrWork" | "socialSituations"
  >("relationships");
  const [causalStepIndex, setCausalStepIndex] = useState<number>(0);
  const [scenarioAnswers, setScenarioAnswers] = useState<
    Record<string, string>
  >({});
  const [noteDraft, setNoteDraft] = useState<string>("");
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  // Citation verification state
  const [verifying, setVerifying] = useState(false);
  const [verifiedCitations, setVerifiedCitations] = useState<
    VerifiedCitation[] | null
  >(null);

  useEffect(() => {
    setLessonContext({
      slug: lesson.slug,
      title: lesson.title,
      pillarTitle: pillar?.title,
    });
    markLessonProgress(lesson.id, 1);
    return () => setLessonContext(null);
  }, [lesson.id, lesson.slug, lesson.title, pillar?.title, setLessonContext, markLessonProgress]);

  useEffect(() => {
    if (savedProgress?.personalNotes !== undefined) {
      setNoteDraft(savedProgress.personalNotes);
    }
    if (savedProgress && savedProgress.depthReached > unlockedStage) {
      setUnlockedStage(savedProgress.depthReached);
    }
  }, [savedProgress, unlockedStage]);

  const unlockUpTo = (stage: number) => {
    setUnlockedStage((prev) => {
      const next = Math.max(prev, stage);
      markLessonProgress(lesson.id, next);
      return next;
    });
  };

  const handleHookSelect = (optionId: string) => {
    setSelectedHookOption(optionId);
    savePredictionChoice(lesson.id, optionId);
    unlockUpTo(2);
  };

  const handleScenarioSelect = (scenarioId: string, optionId: string) => {
    setScenarioAnswers((prev) => {
      const next = { ...prev, [scenarioId]: optionId };
      if (Object.keys(next).length >= lesson.scenarios.length) {
        unlockUpTo(5);
      }
      return next;
    });
  };

  const handleVerifyCitations = async () => {
    setVerifying(true);
    try {
      const query = `${lesson.title} ${
        lesson.depthDrawers.labEvidence.studies[0]?.citation ?? ""
      }`;
      const res = await fetch(
        `/api/citations?q=${encodeURIComponent(query)}`
      );
      if (res.ok) {
        const data = (await res.json()) as { results: VerifiedCitation[] };
        setVerifiedCitations(data.results);
      }
    } catch {
      setVerifiedCitations([]);
    } finally {
      setVerifying(false);
    }
  };

  const accent = pillar
    ? getAccentStyles(pillar.accentToken)
    : getAccentStyles("cerulean");
  const evidenceMeta = getEvidenceMeta(lesson.evidenceTier);
  const { level: evidenceLevel, reason: evidenceReason } =
    getLessonEvidenceLevel(lesson);
  const microExperiment = getLessonMicroExperiment(lesson);
  const showClinicalNotice = isClinicalLesson(lesson);
  const illusion = getLessonIllusion(lesson);
  const researcherCards = getLessonResearcherCards(lesson);
  const expertDebate = getLessonExpertDebate(lesson);
  const glossaryTerms = extractGlossaryTerms(
    `${lesson.coreExplanation.psychologicalMechanism.summary} ${lesson.coreExplanation.biologicalTrigger.summary} ${lesson.coreExplanation.biologicalTrigger.circuit} ${lesson.coreExplanation.biologicalTrigger.neurotransmitters.join(" ")}`
  );
  const isBookmarked = Boolean(savedProgress?.isBookmarked);

  const selectedHookObj = lesson.storyStage.options.find(
    (o) => o.id === selectedHookOption
  );

  const relationLabel = (rel: RelationType) => {
    switch (rel) {
      case "TRIGGERS":
        return "Triggers";
      case "REGULATED_BY":
        return "Regulated By";
      case "CONTRASTS_WITH":
        return "Contrasts With";
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-10 pb-16">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Library
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleBookmark(lesson.id)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              isBookmarked
                ? "border-[var(--accent-insight)]/40 bg-[var(--accent-insight)]/12 text-[var(--accent-insight)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            )}
          >
            <Bookmark
              className="h-3.5 w-3.5"
              fill={isBookmarked ? "currentColor" : "none"}
            />
            {isBookmarked ? "Saved" : "Save"}
          </button>
        </div>
      </div>

      {/* Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          {pillar && (
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium",
                accent.border,
                accent.bg,
                accent.text
              )}
            >
              <span className={cn("h-1.5 w-1.5 rounded-full", accent.dot)} />
              {pillar.title}
            </span>
          )}
          <span
            className={cn(
              "rounded-md border px-2.5 py-1 font-mono text-[11px]",
              evidenceMeta.colorClass
            )}
          >
            {evidenceMeta.label}
          </span>
        </div>

        <h1 className="font-narrative text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
          {lesson.title}
        </h1>

        {/* 5-Stage Progress Indicator */}
        <div className="flex items-center gap-2 pt-2">
          {[1, 2, 3, 4, 5].map((stage) => {
            const active = unlockedStage >= stage;
            return (
              <div key={stage} className="flex flex-1 items-center gap-2">
                <div
                  className={cn(
                    "h-1.5 w-full rounded-full transition-colors duration-300",
                    active
                      ? "bg-[var(--accent-cognitive)]"
                      : "bg-[var(--bg-elevated)]"
                  )}
                />
              </div>
            );
          })}
          <span className="font-mono text-[11px] text-[var(--text-secondary)]">
            Stage {unlockedStage}/5
          </span>
        </div>
      </header>

      {/* STAGE 1: THE HOOK (Interactive Micro-Scenario) */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-limbic)]">
          <span>Stage 1 · The Hook</span>
        </div>

        <p className="prose-ergonomic font-narrative text-lg leading-[1.75] text-[var(--text-primary)]">
          {lesson.storyStage.scene}
        </p>

        <div className="mt-6 space-y-3">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            {lesson.storyStage.question}
          </p>

          <div className="space-y-2.5">
            {lesson.storyStage.options.map((opt) => {
              const selected = selectedHookOption === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleHookSelect(opt.id)}
                  className={cn(
                    "w-full rounded-lg border p-4 text-left text-sm transition-all duration-200 cursor-pointer",
                    selected
                      ? opt.isCorrect
                        ? "border-[var(--accent-somatic)] bg-[var(--accent-somatic)]/12 text-[var(--text-primary)]"
                        : "border-[var(--accent-limbic)] bg-[var(--accent-limbic)]/12 text-[var(--text-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span>{opt.label}</span>
                    {selected && (
                      <CheckCircle2
                        className={cn(
                          "h-4 w-4 shrink-0 mt-0.5",
                          opt.isCorrect
                            ? "text-[var(--accent-somatic)]"
                            : "text-[var(--accent-limbic)]"
                        )}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {selectedHookObj && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: BREATH_EASE }}
                className="mt-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-2 text-sm leading-relaxed text-[var(--text-primary)]"
              >
                <div className="font-mono text-[11px] text-[var(--accent-insight)]">
                  {selectedHookObj.isCorrect
                    ? "32% of learners predicted this — nice intuition."
                    : "68% of learners guessed this too — and fell for the exact illusion your brain creates."}
                </div>
                <p>{selectedHookObj.feedback}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* STAGE 2: THE CORE INSIGHT */}
      {unlockedStage >= 2 && (
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: BREATH_EASE }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-cognitive)]">
              Stage 2 · The Core Insight
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Psychological Mechanism */}
            <div className="rounded-xl border border-[var(--accent-cognitive)]/25 bg-[var(--bg-surface)] p-6 space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-cognitive)]">
                <Lightbulb className="h-4 w-4" />
                Psychological Mechanism
              </div>
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                {lesson.coreExplanation.psychologicalMechanism.title}
              </h2>
              <p className="prose-ergonomic text-sm leading-[1.75] text-[var(--text-secondary)]">
                {lesson.coreExplanation.psychologicalMechanism.summary}
              </p>
              <div className="rounded-lg border border-[var(--accent-insight)]/25 bg-[var(--accent-insight)]/10 p-3.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-insight)]">
                  Aha! Shift
                </span>
                <p className="mt-1 font-narrative text-sm text-[var(--text-primary)]">
                  {lesson.coreExplanation.psychologicalMechanism.keyShift}
                </p>
              </div>
            </div>

            {/* Biological Trigger */}
            <div className="rounded-xl border border-[var(--accent-limbic)]/25 bg-[var(--bg-surface)] p-6 space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-limbic)]">
                <Microscope className="h-4 w-4" />
                Biological Trigger
              </div>
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                {lesson.coreExplanation.biologicalTrigger.title}
              </h2>
              <p className="prose-ergonomic text-sm leading-[1.75] text-[var(--text-secondary)]">
                {lesson.coreExplanation.biologicalTrigger.summary}
              </p>
              <div className="space-y-2 pt-2">
                <div className="rounded-md bg-[var(--bg-elevated)] px-3 py-2 font-mono text-xs text-[var(--text-primary)]">
                  {lesson.coreExplanation.biologicalTrigger.circuit}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {lesson.coreExplanation.biologicalTrigger.neurotransmitters.map(
                    (nt) => (
                      <span
                        key={nt}
                        className="rounded border border-[var(--accent-limbic)]/30 bg-[var(--accent-limbic)]/10 px-2 py-0.5 font-mono text-[11px] text-[var(--accent-limbic)]"
                      >
                        {nt}
                      </span>
                    )
                  )}
                  <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    {lesson.coreExplanation.biologicalTrigger.latency}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {glossaryTerms.length > 0 && (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-somatic)]">
                Plain-English Word Decoder
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {glossaryTerms.map((g) => (
                  <div
                    key={g.term}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 p-3 space-y-0.5"
                  >
                    <div className="font-mono text-xs font-semibold text-[var(--accent-cognitive)]">
                      {g.term}
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {g.meaning}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {illusion && <BrainIllusionWidget illusion={illusion} />}

          {unlockedStage < 3 && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => unlockUpTo(3)}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-cognitive)] px-4 py-2 text-sm font-medium text-[#111318] transition-opacity hover:opacity-90 cursor-pointer"
              >
                Pull Deeper Layers <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </motion.section>
      )}

      {/* STAGE 3: ON-DEMAND DEPTH DRAWERS */}
      {unlockedStage >= 3 && (
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: BREATH_EASE }}
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-somatic)]">
              Stage 3 · On-Demand Depth Drawers
            </span>

            <div className="flex w-full gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:w-auto sm:flex-wrap sm:overflow-visible sm:pb-0">
              {(
                [
                  { id: "hood", label: "Under the Hood", icon: Microscope },
                  { id: "mirrors", label: "Everyday Mirrors", icon: Users },
                  { id: "evidence", label: "Lab Evidence", icon: FlaskConical },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeDepthTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveDepthTab(tab.id)}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer min-h-[40px]",
                      active
                        ? "border-[var(--accent-cognitive)]/40 bg-[var(--accent-cognitive)]/15 text-[var(--text-primary)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {activeDepthTab === "hood" && (
            <div className="space-y-5">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                  Key Neural Circuits
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-[var(--text-primary)]">
                  {lesson.depthDrawers.underTheHood.circuits.map((c) => (
                    <li key={c} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cognitive)]" />
                      <span className="prose-ergonomic">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {lesson.depthDrawers.underTheHood.neurochemistry.map((chem) => (
                  <div
                    key={chem.name}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5"
                  >
                    <span className="font-mono text-xs font-medium text-[var(--accent-limbic)]">
                      {chem.name}
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {chem.role}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-somatic)]">
                  Evolutionary Purpose
                </span>
                <p className="mt-1 prose-ergonomic text-sm text-[var(--text-secondary)]">
                  {lesson.depthDrawers.underTheHood.evolutionaryPurpose}
                </p>
              </div>
            </div>
          )}

          {activeDepthTab === "mirrors" && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "relationships", label: "Relationships" },
                    { id: "collegeOrWork", label: "College & Work" },
                    { id: "socialSituations", label: "Social Situations" },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveMirrorTab(m.id)}
                    className={cn(
                      "rounded-md border px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
                      activeMirrorTab === m.id
                        ? "border-[var(--accent-insight)]/40 bg-[var(--accent-insight)]/15 text-[var(--text-primary)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 text-[var(--text-secondary)]"
                    )}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <p className="prose-ergonomic font-narrative text-base leading-[1.75] text-[var(--text-primary)]">
                {lesson.depthDrawers.everydayMirrors[activeMirrorTab]}
              </p>
            </div>
          )}

          {activeDepthTab === "evidence" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={cn(
                    "rounded-md border px-2.5 py-1 font-mono text-xs",
                    evidenceMeta.colorClass
                  )}
                >
                  {evidenceMeta.label}
                </span>

                <button
                  type="button"
                  onClick={handleVerifyCitations}
                  disabled={verifying}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer disabled:opacity-50"
                >
                  <ExternalLink className="h-3 w-3" />
                  {verifying ? "Querying CrossRef..." : "Verify via CrossRef"}
                </button>
              </div>

              <p className="prose-ergonomic text-sm text-[var(--text-secondary)]">
                {lesson.depthDrawers.labEvidence.confidenceSummary}
              </p>

              <div className="space-y-2.5">
                {lesson.depthDrawers.labEvidence.studies.map((study) => (
                  <div
                    key={study.citation}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-4"
                  >
                    <div className="font-mono text-xs font-medium text-[var(--accent-cognitive)]">
                      {study.citation}
                    </div>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {study.finding}
                    </p>
                  </div>
                ))}
              </div>

              {verifiedCitations && (
                <div className="space-y-2 rounded-lg border border-[var(--accent-somatic)]/30 bg-[var(--accent-somatic)]/8 p-4">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-somatic)]">
                    Live CrossRef / Semantic Scholar Matches
                  </div>
                  {verifiedCitations.length === 0 ? (
                    <p className="text-xs text-[var(--text-secondary)]">
                      No live matches returned (or offline mode).
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {verifiedCitations.map((vc, i) => (
                        <li key={i} className="text-xs text-[var(--text-primary)]">
                          <span className="font-medium">{vc.title}</span>{" "}
                          <span className="text-[var(--text-secondary)]">
                            — {vc.authors} ({vc.year ?? "n.d."})
                          </span>
                          {vc.url && (
                            <a
                              href={vc.url}
                              target="_blank"
                              rel="noreferrer"
                              className="ml-2 font-mono text-[var(--accent-cognitive)] underline"
                            >
                              DOI
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          )}

          {/* 4-Step Evidence Strength Meter */}
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                Evidence Strength Meter
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {(
                [
                  { id: "replicated", label: "Replicated Many Times" },
                  { id: "single_study", label: "Single Study" },
                  { id: "disputed", label: "Disputed" },
                  { id: "debunked", label: "Debunked" },
                ] as const
              ).map((step) => {
                const active = evidenceLevel === step.id;
                return (
                  <div
                    key={step.id}
                    className={cn(
                      "rounded-md border px-2.5 py-1.5 text-center font-mono text-[10px]",
                      active
                        ? "border-[var(--accent-cognitive)] bg-[var(--accent-cognitive)]/15 text-[var(--text-primary)] font-semibold"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] opacity-55"
                    )}
                  >
                    {step.label}
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              {evidenceReason}
            </p>
          </div>

          {lesson.visual_experiment && (
            <VisualExperimentCard experiment={lesson.visual_experiment} />
          )}

          {lesson.id === "lesson-refractory-period" && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--accent-somatic)]/35 bg-[var(--accent-somatic)]/10 p-4">
              <div className="space-y-0.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-somatic)]">
                  Cooldown Integration
                </span>
                <p className="text-xs text-[var(--text-primary)]">
                  Practice clearing an emotional refractory spike in the Mind-Body Vagal Recovery simulator.
                </p>
              </div>
              <Link
                href="/body-cascade"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-somatic)] px-3.5 py-2 text-xs font-semibold text-[#111318] hover:opacity-90"
              >
                Open Vagal Recovery <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}

          {lesson.causal_timeline && lesson.causal_timeline.length > 0 && (
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-insight)]">
                  <Clock className="h-3.5 w-3.5" />
                  Zoom Out in Time · Multi-Timescale Causal Lens
                </div>
                <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                  {lesson.causal_timeline[causalStepIndex]?.horizon}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
                {lesson.causal_timeline.map((entry, idx) => {
                  const active = idx === causalStepIndex;
                  return (
                    <button
                      key={entry.horizon}
                      type="button"
                      onClick={() => setCausalStepIndex(idx)}
                      className={cn(
                        "rounded-md border px-2.5 py-1.5 text-left font-mono text-[11px] transition-colors cursor-pointer",
                        active
                          ? "border-[var(--accent-insight)]/50 bg-[var(--accent-insight)]/15 text-[var(--text-primary)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      )}
                    >
                      {entry.horizon}
                    </button>
                  );
                })}
              </div>

              {lesson.causal_timeline[causalStepIndex] && (
                <motion.div
                  key={lesson.causal_timeline[causalStepIndex].horizon}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: BREATH_EASE }}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 space-y-1"
                >
                  <div className="font-mono text-[11px] font-medium text-[var(--accent-cognitive)]">
                    {lesson.causal_timeline[causalStepIndex].system}
                  </div>
                  <p className="prose-ergonomic text-xs leading-relaxed text-[var(--text-secondary)]">
                    {lesson.causal_timeline[causalStepIndex].mechanism}
                  </p>
                </motion.div>
              )}
            </div>
          )}

          {/* Who Said This? Researcher Character Cards */}
          {researcherCards.length > 0 && (
            <div className="space-y-2.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                Who Said This? · Key Researchers
              </span>
              <div className="grid gap-3 sm:grid-cols-2">
                {researcherCards.map((rc) => (
                  <div
                    key={rc.name}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-3.5 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[var(--text-primary)]">
                        {rc.name}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--accent-cognitive)]">
                        {rc.chapter_or_year}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {rc.role_bio}
                    </p>
                    <div className="font-mono text-[10px] text-[var(--text-secondary)]/80">
                      Source: {rc.book_or_paper}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Where Experts Disagree */}
          {expertDebate && (
            <div className="rounded-lg border border-[var(--accent-cognitive)]/30 bg-[var(--bg-canvas)]/70 p-4 space-y-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-cognitive)]">
                Where Experts Disagree · {expertDebate.topic}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 space-y-1">
                  <div className="font-mono text-[11px] font-semibold text-[var(--accent-insight)]">
                    {expertDebate.side_a.theorist}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {expertDebate.side_a.stance}
                  </p>
                </div>
                <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 space-y-1">
                  <div className="font-mono text-[11px] font-semibold text-[var(--accent-limbic)]">
                    {expertDebate.side_b.theorist}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {expertDebate.side_b.stance}
                  </p>
                </div>
              </div>
              <p className="font-narrative text-xs text-[var(--text-primary)]">
                <strong>Takeaway:</strong> {expertDebate.synthesis}
              </p>
            </div>
          )}

          {/* Book-Grounded Facts & Tips */}
          <div className="grid gap-4 sm:grid-cols-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 p-4">
            <div className="space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-cognitive)]">
                Key Facts (From Research)
              </span>
              <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                {lesson.depthDrawers.labEvidence.studies.map((s) => (
                  <li key={s.citation} className="leading-relaxed">
                    <strong className="text-[var(--text-primary)]">
                      {s.citation}:
                    </strong>{" "}
                    {s.finding}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-somatic)]">
                Practical Tip
              </span>
              <p className="font-narrative text-xs leading-relaxed text-[var(--text-primary)]">
                {lesson.coreExplanation.psychologicalMechanism.keyShift}
              </p>
            </div>
          </div>

          {unlockedStage < 4 && (
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => unlockUpTo(4)}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-cognitive)] px-4 py-2 text-sm font-medium text-[#111318] transition-opacity hover:opacity-90 cursor-pointer"
              >
                Test Applied Intuition <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </motion.section>
      )}

      {/* STAGE 4: APPLIED SCENARIO CHECK */}
      {unlockedStage >= 4 && (
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: BREATH_EASE }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-insight)]">
              Stage 4 · Applied Scenario Check ({lesson.scenarios.length}{" "}
              Dilemmas)
            </span>
          </div>

          <div className="space-y-4">
            {lesson.scenarios.map((sc, idx) => {
              const chosenId = scenarioAnswers[sc.id];
              const chosenOpt = sc.options.find((o) => o.id === chosenId);

              return (
                <div
                  key={sc.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3"
                >
                  <div className="font-mono text-xs text-[var(--text-secondary)]">
                    Dilemma {idx + 1}
                  </div>
                  <p className="prose-ergonomic font-narrative text-base text-[var(--text-primary)]">
                    {sc.dilemma}
                  </p>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {sc.options.map((opt) => {
                      const active = chosenId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleScenarioSelect(sc.id, opt.id)}
                          className={cn(
                            "rounded-lg border p-3.5 text-left text-sm transition-colors cursor-pointer",
                            active
                              ? opt.isCorrect
                                ? "border-[var(--accent-somatic)] bg-[var(--accent-somatic)]/12 text-[var(--text-primary)]"
                                : "border-[var(--accent-limbic)] bg-[var(--accent-limbic)]/12 text-[var(--text-primary)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          )}
                        >
                          {opt.text}
                        </button>
                      );
                    })}
                  </div>

                  {chosenOpt && (
                    <div className="rounded-lg bg-[var(--bg-elevated)] p-3.5 text-xs leading-relaxed text-[var(--text-primary)]">
                      {chosenOpt.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Try This Today Micro-Experiment */}
          <div className="rounded-xl border border-[var(--accent-somatic)]/35 bg-[var(--bg-surface)] p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-somatic)]">
                Try This Today · {microExperiment.duration_label}
              </span>
              <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                {microExperiment.title}
              </span>
            </div>
            <p className="font-narrative text-sm leading-relaxed text-[var(--text-primary)]">
              {microExperiment.instruction}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]">
              <span className="font-mono text-xs text-[var(--text-secondary)]">
                Did it work?
              </span>
              <div className="flex gap-2">
                {(
                  [
                    { id: "worked", label: "Yes" },
                    { id: "partial", label: "Partially" },
                    { id: "not_yet", label: "Not yet" },
                  ] as const
                ).map((opt) => {
                  const selected =
                    savedProgress?.experimentOutcome === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => saveExperimentOutcome(lesson.id, opt.id)}
                      className={cn(
                        "rounded-md border px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
                        selected
                          ? "border-[var(--accent-somatic)] bg-[var(--accent-somatic)]/15 text-[var(--text-primary)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      )}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {showClinicalNotice && (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">
                Educational Boundary:
              </strong>{" "}
              This topic explores stress and nervous-system mechanics for
              educational understanding only—it is not a substitute for clinical
              care. If distress feels overwhelming, consider speaking with a
              licensed mental health professional.
            </div>
          )}

          {unlockedStage < 5 && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => unlockUpTo(5)}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hover)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
              >
                Reveal Connected Pathways <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </motion.section>
      )}

      {/* STAGE 5: CONNECTED PATHWAYS & PERSONAL MARGIN NOTES */}
      {unlockedStage >= 5 && (
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: BREATH_EASE }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-cognitive)]">
              Stage 5 · Connected Pathways
            </span>

            <div className="grid gap-4 sm:grid-cols-3">
              {connections.map(({ lesson: target, relationType }) => (
                <Link
                  key={target.id}
                  href={`/lessons/${target.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-elevated)]/50"
                >
                  <div className="space-y-2">
                    <span className="inline-block rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-insight)]">
                      {relationLabel(relationType)}
                    </span>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-cognitive)]">
                      {target.title}
                    </h3>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-xs text-[var(--accent-cognitive)]">
                    Follow pathway <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Personal Margin Notes */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                <NotebookPen className="h-4 w-4" />
                Personal Margin Notes
              </div>
              {noteSavedToast && (
                <span className="font-mono text-xs text-[var(--accent-somatic)]">
                  Saved locally
                </span>
              )}
            </div>
            <textarea
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              rows={3}
              placeholder="Write a personal reflection or moment you noticed this pattern in your own life..."
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-cognitive)] focus:outline-none"
            />
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  savePersonalNote(lesson.id, noteDraft);
                  setNoteSavedToast(true);
                  setTimeout(() => setNoteSavedToast(false), 2000);
                }}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)] cursor-pointer"
              >
                Save Margin Note
              </button>
            </div>
          </div>
        </motion.section>
      )}
    </div>
  );
}

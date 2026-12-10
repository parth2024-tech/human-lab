"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Flame,
  Wind,
  Play,
  Pause,
  ChevronRight,
  Users,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { BodyCascade, BodyOrganId } from "@/types/psychology";
import { BREATH_EASE, cn } from "@/lib/utils";
import { SAME_EVENT_COMPARISON } from "@/data/seed-cascades-relatable";

interface BodyCascadeSimulatorProps {
  cascades: BodyCascade[];
}

export function BodyCascadeSimulator({ cascades }: BodyCascadeSimulatorProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    cascades[0]?.emotionSlug ?? "fear"
  );
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [selectedOrganId, setSelectedOrganId] = useState<BodyOrganId | null>(
    null
  );
  const [autonomicOverlay, setAutonomicOverlay] = useState<
    "auto" | "sympathetic" | "parasympathetic"
  >("auto");
  const [isPlaying, setIsPlaying] = useState(false);
  const [compareMode, setCompareMode] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const activeCascade =
    cascades.find((c) => c.emotionSlug === selectedSlug) ?? cascades[0]!;
  const currentStep =
    activeCascade.timelineSteps[stepIndex] ?? activeCascade.timelineSteps[0]!;

  const effectiveMode =
    autonomicOverlay === "auto" ? currentStep.mode : autonomicOverlay;

  const isSympathetic = effectiveMode === "sympathetic";
  const glowColor = isSympathetic
    ? "var(--accent-limbic)"
    : "var(--accent-somatic)";

  // Reset step & organ when switching emotion state
  const handleSelectEmotion = (slug: string) => {
    setSelectedSlug(slug);
    setStepIndex(0);
    setSelectedOrganId(null);
    setAutonomicOverlay("auto");
    setIsPlaying(false);
  };

  // Auto-play timeline
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= activeCascade.timelineSteps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2400);
    return () => clearInterval(timer);
  }, [isPlaying, activeCascade.timelineSteps.length]);

  // Optional Web Audio Pulse / Breath Sync (muted by default, deterministic teardown)
  useEffect(() => {
    if (!audioEnabled) {
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
      return;
    }

    const AudioCtx = window.AudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;

    const playTone = () => {
      if (ctx.state === "suspended") {
        void ctx.resume();
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      if (isSympathetic) {
        // Gentle low-frequency heartbeat thump (~68 Hz)
        osc.type = "sine";
        osc.frequency.setValueAtTime(68, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.08, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.2);
      } else {
        // Soft slow vagal exhale tone (~174 Hz)
        osc.type = "sine";
        osc.frequency.setValueAtTime(174, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.035, now + 0.4);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.9);
      }
    };

    playTone();
    const intervalMs = isSympathetic ? 850 : 2600;
    const timer = setInterval(playTone, intervalMs);

    return () => {
      clearInterval(timer);
      void ctx.close();
      audioCtxRef.current = null;
    };
  }, [audioEnabled, isSympathetic]);

  const activeOrgans = currentStep.activeOrgans;
  const focusedOrgan =
    activeOrgans.find((o) => o.organId === selectedOrganId) ?? activeOrgans[0];

  const isOrganActive = (id: BodyOrganId) =>
    activeOrgans.some((o) => o.organId === id);

  const getOrganOpacity = (id: BodyOrganId) => {
    const match = activeOrgans.find((o) => o.organId === id);
    return match ? 0.35 + match.intensity * 0.65 : 0.16;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--accent-limbic)]">
          <Activity className="h-3.5 w-3.5" />
          INTERACTIVE MIND-BODY SIMULATOR
        </div>
        <h1 className="font-narrative text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
          The Mind-Body Cascade
        </h1>
        <p className="prose-ergonomic text-sm text-[var(--text-secondary)]">
          Watch how a psychological trigger ripples through brain circuits,
          hormones, and organs across milliseconds to minutes. Scrub the
          timeline or click any glowing organ.
        </p>
      </header>

      {/* State Selector Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex w-full gap-2 overflow-x-auto no-scrollbar pb-1 sm:w-auto sm:flex-wrap sm:overflow-visible sm:pb-0">
          {cascades.map((c) => {
            const active = c.emotionSlug === activeCascade.emotionSlug;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => handleSelectEmotion(c.emotionSlug)}
                className={cn(
                  "shrink-0 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "border-[var(--accent-limbic)]/50 bg-[var(--accent-limbic)]/15 text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {c.title}
              </button>
            );
          })}
        </div>

        {/* Autonomic Mode Toggle + Same Event Split + Audio Toggle */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCompareMode((m) => !m)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              compareMode
                ? "border-[var(--accent-cognitive)]/50 bg-[var(--accent-cognitive)]/15 text-[var(--text-primary)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            )}
          >
            <Users className="h-3.5 w-3.5" />
            Same Event, Two People
          </button>

          <button
            type="button"
            onClick={() => setAudioEnabled((a) => !a)}
            aria-label={audioEnabled ? "Mute pulse audio" : "Enable pulse audio"}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              audioEnabled
                ? "border-[var(--accent-somatic)]/50 bg-[var(--accent-somatic)]/15 text-[var(--accent-somatic)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            )}
          >
            {audioEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            {audioEnabled ? "Pulse Audio On" : "Audio Muted"}
          </button>

          <div className="flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
          <button
            type="button"
            onClick={() => {
              setAutonomicOverlay("sympathetic");
              const symIdx = activeCascade.timelineSteps.findIndex(
                (s) => s.mode === "sympathetic"
              );
              if (symIdx >= 0) setStepIndex(symIdx);
            }}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
              isSympathetic
                ? "bg-[var(--accent-limbic)]/20 text-[var(--accent-limbic)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            )}
          >
            <Flame className="h-3.5 w-3.5" />
            Sympathetic Accelerator
          </button>
          <button
            type="button"
            onClick={() => {
              setAutonomicOverlay("parasympathetic");
              const paraIdx = activeCascade.timelineSteps.findIndex(
                (s) => s.mode === "parasympathetic"
              );
              if (paraIdx >= 0) setStepIndex(paraIdx);
            }}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
              !isSympathetic
                ? "bg-[var(--accent-somatic)]/20 text-[var(--accent-somatic)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            )}
          >
            <Wind className="h-3.5 w-3.5" />
            Parasympathetic Brake
          </button>
        </div>
        </div>
      </div>

      {/* Same Event, Two People Split Mode */}
      {compareMode && (
        <section className="rounded-xl border border-[var(--accent-cognitive)]/30 bg-[var(--bg-surface)] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-cognitive)]">
                Same Event, Two Nervous Systems
              </span>
              <h2 className="font-narrative text-lg text-[var(--text-primary)]">
                Trigger: {SAME_EVENT_COMPARISON.triggerEvent}
              </h2>
            </div>
            <span className="font-mono text-xs text-[var(--text-secondary)]">
              {currentStep.timeLabel}
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Anxious / Sensitized */}
            {(() => {
              const anx =
                SAME_EVENT_COMPARISON.anxious_sensitized[stepIndex] ??
                SAME_EVENT_COMPARISON.anxious_sensitized[0]!;
              return (
                <div className="rounded-lg border border-[var(--accent-limbic)]/35 bg-[var(--bg-canvas)]/70 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-[var(--accent-limbic)]">
                      Anxious / Sensitized System
                    </span>
                    <span className="font-mono text-[10px] text-[var(--text-secondary)]">
                      {anx.activeOrgans[0]?.neurotransmitter}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {anx.headline}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {anx.summary} {anx.activeOrgans[0]?.physiologicalEffect}
                  </p>
                </div>
              );
            })()}

            {/* Calm / Regulated */}
            {(() => {
              const calm =
                SAME_EVENT_COMPARISON.calm_regulated[stepIndex] ??
                SAME_EVENT_COMPARISON.calm_regulated[0]!;
              return (
                <div className="rounded-lg border border-[var(--accent-somatic)]/35 bg-[var(--bg-canvas)]/70 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-[var(--accent-somatic)]">
                      Calm / Regulated System
                    </span>
                    <span className="font-mono text-[10px] text-[var(--text-secondary)]">
                      {calm.activeOrgans[0]?.neurotransmitter}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {calm.headline}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {calm.summary} {calm.activeOrgans[0]?.physiologicalEffect}
                  </p>
                </div>
              );
            })()}
          </div>
        </section>
      )}

      {/* Interactive Timeline Scrubber */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (stepIndex >= activeCascade.timelineSteps.length - 1) {
                  setStepIndex(0);
                }
                setAutonomicOverlay("auto");
                setIsPlaying((p) => !p);
              }}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--border-hover)] cursor-pointer"
              aria-label={isPlaying ? "Pause timeline" : "Play timeline"}
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
            </button>
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                Timeline Scrubber
              </span>
              <div className="text-sm font-semibold text-[var(--text-primary)]">
                {currentStep.timeLabel} — {currentStep.headline}
              </div>
            </div>
          </div>

          <span
            className={cn(
              "rounded-md border px-2.5 py-1 font-mono text-[11px] uppercase",
              isSympathetic
                ? "border-[var(--accent-limbic)]/40 bg-[var(--accent-limbic)]/12 text-[var(--accent-limbic)]"
                : "border-[var(--accent-somatic)]/40 bg-[var(--accent-somatic)]/12 text-[var(--accent-somatic)]"
            )}
          >
            {isSympathetic ? "Sympathetic Drive" : "Parasympathetic Recovery"}
          </span>
        </div>

        {/* Step Buttons */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {activeCascade.timelineSteps.map((step, idx) => {
            const active = idx === stepIndex;
            return (
              <button
                key={step.timeLabel}
                type="button"
                onClick={() => {
                  setAutonomicOverlay("auto");
                  setIsPlaying(false);
                  setStepIndex(idx);
                  setSelectedOrganId(null);
                }}
                className={cn(
                  "rounded-lg border p-2.5 text-left transition-all cursor-pointer",
                  active
                    ? isSympathetic
                      ? "border-[var(--accent-limbic)]/50 bg-[var(--accent-limbic)]/12 text-[var(--text-primary)]"
                      : "border-[var(--accent-somatic)]/50 bg-[var(--accent-somatic)]/12 text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                <div className="font-mono text-xs font-semibold">
                  {step.timeLabel}
                </div>
                <div className="mt-0.5 truncate text-[11px]">
                  {step.headline}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Split-Screen Viewport */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT: Interactive Anatomical SVG */}
        <div className="lg:col-span-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 flex flex-col items-center justify-center relative overflow-hidden">
          <svg
            viewBox="0 0 360 480"
            className="w-full max-w-[340px] h-auto select-none"
            role="img"
            aria-label="Interactive Mind-Body Anatomical Diagram"
          >
            <defs>
              <filter id="organGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Subtle Human Silhouette Outline */}
            <path
              d="M180 28 C145 28 125 56 125 88 C125 112 138 130 155 138 L155 156 C120 165 86 184 78 220 L62 325 L88 330 L102 240 L106 390 L118 456 L160 456 L168 355 L192 355 L200 456 L242 456 L254 390 L258 240 L272 330 L298 325 L282 220 C274 184 240 165 205 156 L205 138 C222 130 235 112 235 88 C235 56 215 28 180 28 Z"
              fill="var(--bg-elevated)"
              fillOpacity="0.45"
              stroke="var(--border-hover)"
              strokeWidth="1.5"
            />

            {/* VAGUS NERVE PATHWAY */}
            <motion.path
              d="M180 112 C180 140 176 175 178 212 C180 245 182 275 180 308"
              fill="none"
              stroke={
                isOrganActive("vagus")
                  ? glowColor
                  : "var(--text-secondary)"
              }
              strokeWidth={isOrganActive("vagus") ? 3.5 : 1.5}
              strokeDasharray="4 4"
              opacity={getOrganOpacity("vagus")}
              animate={
                isOrganActive("vagus")
                  ? { strokeDashoffset: [0, -16] }
                  : {}
              }
              transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}
              className="cursor-pointer"
              onClick={() => setSelectedOrganId("vagus")}
            />

            {/* PREFRONTAL CORTEX (PFC) */}
            <motion.circle
              cx="180"
              cy="64"
              r="18"
              fill={isOrganActive("pfc") ? glowColor : "var(--text-secondary)"}
              opacity={getOrganOpacity("pfc")}
              filter={isOrganActive("pfc") ? "url(#organGlow)" : undefined}
              animate={isOrganActive("pfc") ? { scale: [1, 1.07, 1] } : {}}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
              className="cursor-pointer"
              onClick={() => setSelectedOrganId("pfc")}
            />
            <text
              x="180"
              y="67"
              textAnchor="middle"
              className="fill-[var(--text-primary)] font-mono text-[8px] pointer-events-none"
            >
              PFC
            </text>

            {/* AMYGDALA */}
            <motion.circle
              cx="164"
              cy="88"
              r="10"
              fill={
                isOrganActive("amygdala") ? glowColor : "var(--text-secondary)"
              }
              opacity={getOrganOpacity("amygdala")}
              filter={isOrganActive("amygdala") ? "url(#organGlow)" : undefined}
              animate={
                isOrganActive("amygdala") ? { scale: [1, 1.14, 1] } : {}
              }
              transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
              className="cursor-pointer"
              onClick={() => setSelectedOrganId("amygdala")}
            />

            {/* HYPOTHALAMUS */}
            <motion.circle
              cx="196"
              cy="88"
              r="9"
              fill={
                isOrganActive("hypothalamus")
                  ? glowColor
                  : "var(--text-secondary)"
              }
              opacity={getOrganOpacity("hypothalamus")}
              filter={
                isOrganActive("hypothalamus") ? "url(#organGlow)" : undefined
              }
              className="cursor-pointer"
              onClick={() => setSelectedOrganId("hypothalamus")}
            />

            {/* LUNGS */}
            <motion.g
              opacity={getOrganOpacity("lungs")}
              filter={isOrganActive("lungs") ? "url(#organGlow)" : undefined}
              className="cursor-pointer"
              onClick={() => setSelectedOrganId("lungs")}
            >
              <ellipse
                cx="152"
                cy="212"
                rx="18"
                ry="28"
                fill={
                  isOrganActive("lungs") ? glowColor : "var(--text-secondary)"
                }
              />
              <ellipse
                cx="208"
                cy="212"
                rx="18"
                ry="28"
                fill={
                  isOrganActive("lungs") ? glowColor : "var(--text-secondary)"
                }
              />
            </motion.g>

            {/* HEART */}
            <motion.path
              d="M180 226 C174 214 162 214 162 224 C162 234 180 246 180 246 C180 246 198 234 198 224 C198 214 186 214 180 226 Z"
              fill={isOrganActive("heart") ? glowColor : "var(--text-secondary)"}
              opacity={getOrganOpacity("heart")}
              filter={isOrganActive("heart") ? "url(#organGlow)" : undefined}
              animate={
                isOrganActive("heart")
                  ? { scale: [1, 1.12, 1] }
                  : {}
              }
              style={{ transformOrigin: "180px 230px" }}
              transition={{
                repeat: Infinity,
                duration: isSympathetic ? 0.75 : 1.5,
                ease: "easeInOut",
              }}
              className="cursor-pointer"
              onClick={() => setSelectedOrganId("heart")}
            />

            {/* GUT / STOMACH */}
            <motion.ellipse
              cx="180"
              cy="302"
              rx="26"
              ry="20"
              fill={isOrganActive("gut") ? glowColor : "var(--text-secondary)"}
              opacity={getOrganOpacity("gut")}
              filter={isOrganActive("gut") ? "url(#organGlow)" : undefined}
              className="cursor-pointer"
              onClick={() => setSelectedOrganId("gut")}
            />

            {/* SKELETAL MUSCLES (Shoulders / Quads) */}
            <motion.g
              opacity={getOrganOpacity("muscles")}
              filter={isOrganActive("muscles") ? "url(#organGlow)" : undefined}
              className="cursor-pointer"
              onClick={() => setSelectedOrganId("muscles")}
            >
              <rect
                x="122"
                y="366"
                width="26"
                height="62"
                rx="12"
                fill={
                  isOrganActive("muscles") ? glowColor : "var(--text-secondary)"
                }
              />
              <rect
                x="212"
                y="366"
                width="26"
                height="62"
                rx="12"
                fill={
                  isOrganActive("muscles") ? glowColor : "var(--text-secondary)"
                }
              />
            </motion.g>

            {/* SWEAT GLANDS (Palm & Forehead markers) */}
            <motion.g
              opacity={getOrganOpacity("sweat_glands")}
              filter={
                isOrganActive("sweat_glands") ? "url(#organGlow)" : undefined
              }
              className="cursor-pointer"
              onClick={() => setSelectedOrganId("sweat_glands")}
            >
              <circle
                cx="75"
                cy="320"
                r="9"
                fill={
                  isOrganActive("sweat_glands")
                    ? glowColor
                    : "var(--text-secondary)"
                }
              />
              <circle
                cx="285"
                cy="320"
                r="9"
                fill={
                  isOrganActive("sweat_glands")
                    ? glowColor
                    : "var(--text-secondary)"
                }
              />
            </motion.g>
          </svg>

          <p className="mt-2 font-mono text-[11px] text-[var(--text-secondary)]">
            Click any highlighted organ to inspect its neurochemistry
          </p>
        </div>

        {/* RIGHT: Synchronized Biological Breakdown */}
        <div className="lg:col-span-6 space-y-4">
          <motion.div
            key={`${activeCascade.id}-${stepIndex}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: BREATH_EASE }}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3"
          >
            <span className="font-mono text-xs text-[var(--text-secondary)]">
              {currentStep.timeLabel} · Stage Overview
            </span>
            <h2 className="text-xl font-semibold text-[var(--text-primary)]">
              {currentStep.headline}
            </h2>
            <p className="prose-ergonomic text-sm leading-relaxed text-[var(--text-secondary)]">
              {currentStep.summary}
            </p>
          </motion.div>

          {/* Active Organ Selector Chips */}
          <div className="flex flex-wrap gap-2">
            {activeOrgans.map((organ) => {
              const selected = focusedOrgan?.organId === organ.organId;
              return (
                <button
                  key={organ.organId}
                  type="button"
                  onClick={() => setSelectedOrganId(organ.organId)}
                  className={cn(
                    "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                    selected
                      ? isSympathetic
                        ? "border-[var(--accent-limbic)]/50 bg-[var(--accent-limbic)]/15 text-[var(--text-primary)]"
                        : "border-[var(--accent-somatic)]/50 bg-[var(--accent-somatic)]/15 text-[var(--text-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {organ.organName}
                </button>
              );
            })}
          </div>

          {/* Focused Organ Detail Card */}
          {focusedOrgan && (
            <motion.div
              key={focusedOrgan.organId}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: BREATH_EASE }}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                  {focusedOrgan.organName}
                </h3>
                <span
                  className={cn(
                    "rounded border px-2.5 py-0.5 font-mono text-[11px]",
                    isSympathetic
                      ? "border-[var(--accent-limbic)]/35 bg-[var(--accent-limbic)]/10 text-[var(--accent-limbic)]"
                      : "border-[var(--accent-somatic)]/35 bg-[var(--accent-somatic)]/10 text-[var(--accent-somatic)]"
                  )}
                >
                  {focusedOrgan.neurotransmitter}
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                    Physiological Effect
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
                    {focusedOrgan.physiologicalEffect}
                  </p>
                </div>

                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-insight)]">
                    Evolutionary Reason
                  </span>
                  <p className="mt-1 font-narrative text-sm text-[var(--text-secondary)]">
                    {focusedOrgan.evolutionaryReason}
                  </p>
                </div>
              </div>

              {stepIndex < activeCascade.timelineSteps.length - 1 && (
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setStepIndex((i) => i + 1);
                      setSelectedOrganId(null);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-cognitive)] hover:underline cursor-pointer"
                  >
                    Advance to{" "}
                    {activeCascade.timelineSteps[stepIndex + 1]?.timeLabel}
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

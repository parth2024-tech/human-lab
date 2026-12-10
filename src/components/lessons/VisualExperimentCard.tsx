"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Sliders, ZoomOut, CheckCircle2 } from "lucide-react";
import type { VisualExperiment } from "@/types/psychology";
import { BREATH_EASE, cn } from "@/lib/utils";

interface VisualExperimentCardProps {
  experiment: VisualExperiment;
}

export function VisualExperimentCard({
  experiment,
}: VisualExperimentCardProps) {
  // Context Zoom-Out state
  const [selectedGuess, setSelectedGuess] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  // Face Muscle Mixer state (-100 to 100 or 0 to 100)
  const [brows, setBrows] = useState<number>(20); // -40 furrowed, +50 raised
  const [eyelids, setEyelids] = useState<number>(60); // 0 neutral, 100 crinkled/narrowed (Duchenne)
  const [mouth, setMouth] = useState<number>(70); // 0 neutral, 100 smile, -50 asymmetric smirk
  const [asymmetric, setAsymmetric] = useState<boolean>(false);

  const applyPreset = (
    preset: "joy" | "polite" | "contempt" | "surprise"
  ) => {
    switch (preset) {
      case "joy":
        setBrows(15);
        setEyelids(90);
        setMouth(85);
        setAsymmetric(false);
        break;
      case "polite":
        setBrows(5);
        setEyelids(10);
        setMouth(75);
        setAsymmetric(false);
        break;
      case "contempt":
        setBrows(-10);
        setEyelids(25);
        setMouth(55);
        setAsymmetric(true);
        break;
      case "surprise":
        setBrows(60);
        setEyelids(0);
        setMouth(-30);
        setAsymmetric(false);
        break;
    }
  };

  if (experiment.experimentType === "context_zoom_out") {
    return (
      <div className="rounded-xl border border-[var(--accent-insight)]/30 bg-[var(--bg-canvas)]/70 p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-insight)]">
            <ZoomOut className="h-4 w-4" />
            {experiment.title}
          </div>
          <span className="font-mono text-[10px] text-[var(--text-secondary)]">
            {revealed ? "Full Context Revealed" : "Cropped Face Only"}
          </span>
        </div>

        <p className="prose-ergonomic text-sm text-[var(--text-secondary)]">
          {experiment.isolatedPrompt}
        </p>

        {/* Interactive SVG: Zoomed-in intense face vs. Zoomed-out Olympic Winner */}
        <div className="flex flex-col items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
          <svg
            viewBox={revealed ? "0 0 320 200" : "95 25 130 110"}
            className="h-48 w-full max-w-sm transition-all duration-500"
            role="img"
            aria-label="Context Zoom-Out Expression Experiment"
          >
            {/* Background Stadium / Gold Medal Context (visible on reveal) */}
            {revealed && (
              <g>
                <rect
                  x="10"
                  y="10"
                  width="300"
                  height="180"
                  rx="10"
                  fill="var(--bg-elevated)"
                  opacity="0.5"
                />
                {/* Raised Victory Arms */}
                <path
                  d="M115 145 L72 68 M205 145 L248 68"
                  stroke="var(--accent-insight)"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                {/* Gold Medal */}
                <circle
                  cx="160"
                  cy="168"
                  r="14"
                  fill="var(--accent-insight)"
                />
                <text
                  x="160"
                  y="172"
                  textAnchor="middle"
                  className="fill-[#111318] font-mono text-[10px] font-bold"
                >
                  #1
                </text>
              </g>
            )}

            {/* Head */}
            <circle
              cx="160"
              cy="80"
              r="38"
              fill="var(--bg-elevated)"
              stroke="var(--text-primary)"
              strokeWidth="2"
            />
            {/* Squeezed-shut intense eyes */}
            <path
              d="M138 72 L152 76 L138 80"
              fill="none"
              stroke="var(--text-primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M182 72 L168 76 L182 80"
              fill="none"
              stroke="var(--text-primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Furrowed intense brows */}
            <path
              d="M135 63 L154 68 M185 63 L166 68"
              stroke="var(--accent-limbic)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Wide-open screaming mouth */}
            <ellipse
              cx="160"
              cy="98"
              rx="14"
              ry="11"
              fill="var(--accent-limbic)"
              fillOpacity="0.35"
              stroke="var(--text-primary)"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {experiment.guessOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelectedGuess(opt.id)}
              className={cn(
                "rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer",
                selectedGuess === opt.id
                  ? "border-[var(--accent-cognitive)] bg-[var(--accent-cognitive)]/15 text-[var(--text-primary)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {selectedGuess && !revealed && (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-insight)] px-4 py-2 text-xs font-semibold text-[#111318] hover:opacity-90 cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" /> Zoom Out to Reveal Context
          </button>
        )}

        {revealed && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: BREATH_EASE }}
            className="rounded-lg border border-[var(--accent-somatic)]/35 bg-[var(--accent-somatic)]/10 p-4 space-y-1.5"
          >
            <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-somatic)]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {experiment.revealTitle}
            </div>
            <p className="text-xs leading-relaxed text-[var(--text-primary)]">
              {experiment.revealExplanation}
            </p>
          </motion.div>
        )}
      </div>
    );
  }

  // Interactive Face Muscle Mixer (FACS Lab)
  const browY = 62 - brows * 0.16;
  const cheekLift = eyelids * 0.08;
  const leftMouthY = asymmetric ? 112 : 112 - mouth * 0.14;
  const rightMouthY = 112 - mouth * 0.14;
  const mouthOpen = mouth < 0 ? Math.abs(mouth) * 0.28 : 2;

  return (
    <div className="rounded-xl border border-[var(--accent-cognitive)]/30 bg-[var(--bg-canvas)]/70 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-cognitive)]">
          <Sliders className="h-4 w-4" />
          {experiment.title}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "joy", label: "Genuine Joy" },
              { id: "polite", label: "Polite Smile" },
              { id: "contempt", label: "Contempt" },
              { id: "surprise", label: "Surprise" },
            ] as const
          ).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p.id)}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 items-center">
        {/* Interactive FACS SVG Face */}
        <div className="flex justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
          <svg
            viewBox="0 0 220 170"
            className="h-44 w-full max-w-[230px]"
            role="img"
            aria-label="Interactive Face Muscle Mixer"
          >
            {/* Face Contour */}
            <ellipse
              cx="110"
              cy="85"
              rx="58"
              ry="68"
              fill="var(--bg-elevated)"
              stroke="var(--border-hover)"
              strokeWidth="2"
            />

            {/* Eyebrows */}
            <path
              d={`M72 ${browY} Q85 ${browY - 6} 98 ${browY}`}
              fill="none"
              stroke="var(--text-primary)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d={`M122 ${browY} Q135 ${browY - 6} 148 ${browY}`}
              fill="none"
              stroke="var(--text-primary)"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Eyes + Orbicularis Oculi Crinkles */}
            <ellipse
              cx="85"
              cy="78"
              rx="9"
              ry={Math.max(3, 8 - eyelids * 0.045)}
              fill="var(--text-primary)"
            />
            <ellipse
              cx="135"
              cy="78"
              rx="9"
              ry={Math.max(3, 8 - eyelids * 0.045)}
              fill="var(--text-primary)"
            />

            {/* Duchenne Crow's-Feet / Cheek Lift */}
            {eyelids > 45 && (
              <g
                stroke="var(--accent-somatic)"
                strokeWidth="1.8"
                strokeLinecap="round"
                opacity={(eyelids - 45) / 55}
              >
                <path d="M68 75 L61 72 M68 80 L60 81" />
                <path d="M152 75 L159 72 M152 80 L160 81" />
                <path
                  d={`M72 ${94 - cheekLift * 0.4} Q85 ${88 - cheekLift * 0.4} 98 ${94 - cheekLift * 0.4}`}
                  fill="none"
                />
                <path
                  d={`M122 ${94 - cheekLift * 0.4} Q135 ${88 - cheekLift * 0.4} 148 ${94 - cheekLift * 0.4}`}
                  fill="none"
                />
              </g>
            )}

            {/* Mouth (Zygomatic Major / Asymmetric Buccinator) */}
            <path
              d={`M85 ${leftMouthY} Q110 ${118 + mouthOpen} 135 ${rightMouthY}`}
              fill={mouthOpen > 6 ? "var(--bg-canvas)" : "none"}
              stroke={
                asymmetric
                  ? "var(--accent-limbic)"
                  : "var(--accent-cognitive)"
              }
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Sliders */}
        <div className="space-y-3 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between font-mono text-[11px] text-[var(--text-secondary)]">
              <span>Inner/Outer Eyebrows</span>
              <span>{brows}</span>
            </div>
            <input
              type="range"
              min={-40}
              max={60}
              value={brows}
              onChange={(e) => setBrows(Number(e.target.value))}
              className="w-full accent-[var(--accent-cognitive)]"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between font-mono text-[11px] text-[var(--text-secondary)]">
              <span>Eyelids (Orbicularis Oculi)</span>
              <span>{eyelids}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={eyelids}
              onChange={(e) => setEyelids(Number(e.target.value))}
              className="w-full accent-[var(--accent-somatic)]"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between font-mono text-[11px] text-[var(--text-secondary)]">
              <span>Mouth Corners (Zygomatic)</span>
              <span>{mouth}</span>
            </div>
            <input
              type="range"
              min={-40}
              max={100}
              value={mouth}
              onChange={(e) => setMouth(Number(e.target.value))}
              className="w-full accent-[var(--accent-insight)]"
            />
          </div>

          <p className="text-[11px] leading-relaxed text-[var(--text-secondary)] pt-1">
            {experiment.revealExplanation}
          </p>
        </div>
      </div>
    </div>
  );
}

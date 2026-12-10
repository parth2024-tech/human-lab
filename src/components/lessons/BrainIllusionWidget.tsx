"use client";

import React, { useEffect, useState } from "react";
import { Brain, Play, RotateCcw, Eye, Timer } from "lucide-react";
import type { InteractiveIllusion } from "@/types/psychology";
import { cn } from "@/lib/utils";

interface BrainIllusionWidgetProps {
  illusion: InteractiveIllusion;
}

const STROOP_ROUNDS = [
  { word: "BLUE", ink: "BLUE", hex: "#6B9BD2", congruent: true },
  { word: "GREEN", ink: "GREEN", hex: "#6BA38F", congruent: true },
  { word: "GOLD", ink: "GOLD", hex: "#D4A853", congruent: true },
  { word: "RED", ink: "BLUE", hex: "#6B9BD2", congruent: false },
  { word: "BLUE", ink: "RED", hex: "#D97757", congruent: false },
  { word: "GREEN", ink: "GOLD", hex: "#D4A853", congruent: false },
] as const;

const COLOR_CHOICES = [
  { id: "RED", label: "Red", hex: "#D97757" },
  { id: "BLUE", label: "Blue", hex: "#6B9BD2" },
  { id: "GREEN", label: "Green", hex: "#6BA38F" },
  { id: "GOLD", label: "Gold", hex: "#D4A853" },
] as const;

const DRM_WORDS = [
  "bed",
  "rest",
  "awake",
  "tired",
  "dream",
  "wake",
  "snooze",
  "blanket",
  "doze",
  "slumber",
];

const DRM_TEST_CHOICES = ["bed", "SLEEP", "blanket", "coffee", "doze", "pillow"];

export function BrainIllusionWidget({ illusion }: BrainIllusionWidgetProps) {
  // Stroop state
  const [stroopIndex, setStroopIndex] = useState<number>(-1);
  const [roundStartMs, setRoundStartMs] = useState<number>(0);
  const [congruentTimes, setCongruentTimes] = useState<number[]>([]);
  const [incongruentTimes, setIncongruentTimes] = useState<number[]>([]);

  // False Memory state
  const [drmPhase, setDrmPhase] = useState<"idle" | "flashing" | "quiz" | "done">("idle");
  const [drmWordIdx, setDrmWordIdx] = useState(0);
  const [drmSelected, setDrmSelected] = useState<string[]>([]);

  // Change Blindness state
  const [cbRunning, setCbRunning] = useState(false);
  const [cbFrame, setCbFrame] = useState<"A" | "blank" | "B">("A");
  const [cbCycles, setCbCycles] = useState(0);
  const [cbSpotted, setCbSpotted] = useState(false);

  // DRM word flasher
  useEffect(() => {
    if (drmPhase !== "flashing") return;
    const timer = setTimeout(() => {
      if (drmWordIdx < DRM_WORDS.length - 1) {
        setDrmWordIdx((i) => i + 1);
      } else {
        setDrmPhase("quiz");
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, [drmPhase, drmWordIdx]);

  // Change blindness flicker loop (A 750ms -> blank 250ms -> B 750ms -> blank 250ms)
  useEffect(() => {
    if (!cbRunning || cbSpotted) return;
    let cancelled = false;
    const sequence = async () => {
      const steps: Array<{ frame: "A" | "blank" | "B"; ms: number }> = [
        { frame: "A", ms: 750 },
        { frame: "blank", ms: 250 },
        { frame: "B", ms: 750 },
        { frame: "blank", ms: 250 },
      ];
      let idx = 0;
      while (!cancelled) {
        const s = steps[idx % steps.length]!;
        setCbFrame(s.frame);
        if (s.frame === "A" && idx > 0) {
          setCbCycles((c) => c + 1);
        }
        await new Promise((r) => setTimeout(r, s.ms));
        idx++;
      }
    };
    void sequence();
    return () => {
      cancelled = true;
    };
  }, [cbRunning, cbSpotted]);

  const startStroop = () => {
    setCongruentTimes([]);
    setIncongruentTimes([]);
    setStroopIndex(0);
    setRoundStartMs(performance.now());
  };

  const handleStroopPick = (colorId: string) => {
    const current = STROOP_ROUNDS[stroopIndex];
    if (!current) return;
    const elapsed = Math.round(performance.now() - roundStartMs);

    if (colorId === current.ink) {
      if (current.congruent) {
        setCongruentTimes((p) => [...p, elapsed]);
      } else {
        setIncongruentTimes((p) => [...p, elapsed]);
      }
      if (stroopIndex < STROOP_ROUNDS.length - 1) {
        setStroopIndex((i) => i + 1);
        setRoundStartMs(performance.now());
      } else {
        setStroopIndex(STROOP_ROUNDS.length);
      }
    }
  };

  const avg = (arr: number[]) =>
    arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : 0;

  return (
    <div className="rounded-xl border border-[var(--accent-insight)]/30 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-insight)]">
          <Brain className="h-4 w-4" />
          {illusion.title}
        </div>
        <span className="font-mono text-[10px] text-[var(--text-secondary)]">
          20-Sec Lab
        </span>
      </div>

      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
        {illusion.prompt}
      </p>

      {/* MODE 1: STROOP */}
      {illusion.type === "stroop" && (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-4 space-y-4">
          {stroopIndex === -1 && (
            <button
              type="button"
              onClick={startStroop}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-insight)] px-4 py-2 text-xs font-semibold text-[#111318] hover:opacity-90 cursor-pointer"
            >
              <Play className="h-3.5 w-3.5" /> Start 6-Round Stroop Timer
            </button>
          )}

          {stroopIndex >= 0 && stroopIndex < STROOP_ROUNDS.length && (
            <div className="space-y-4 text-center">
              <div className="font-mono text-[11px] text-[var(--text-secondary)]">
                Round {stroopIndex + 1} / {STROOP_ROUNDS.length} · Click the INK
                COLOR
              </div>
              <div
                className="font-mono text-3xl font-bold tracking-wider py-2"
                style={{ color: STROOP_ROUNDS[stroopIndex]!.hex }}
              >
                {STROOP_ROUNDS[stroopIndex]!.word}
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {COLOR_CHOICES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleStroopPick(c.id)}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)] cursor-pointer"
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {stroopIndex >= STROOP_ROUNDS.length && (
            <div className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-md bg-[var(--bg-surface)] p-3">
                  <div className="font-mono text-[10px] text-[var(--text-secondary)]">
                    Matched Avg
                  </div>
                  <div className="font-mono text-lg font-semibold text-[var(--accent-somatic)]">
                    {avg(congruentTimes)} ms
                  </div>
                </div>
                <div className="rounded-md bg-[var(--bg-surface)] p-3">
                  <div className="font-mono text-[10px] text-[var(--text-secondary)]">
                    Mismatched Avg
                  </div>
                  <div className="font-mono text-lg font-semibold text-[var(--accent-limbic)]">
                    {avg(incongruentTimes)} ms
                  </div>
                </div>
                <div className="rounded-md bg-[var(--bg-surface)] p-3">
                  <div className="font-mono text-[10px] text-[var(--text-secondary)]">
                    PFC Interference
                  </div>
                  <div className="font-mono text-lg font-semibold text-[var(--accent-insight)]">
                    +{Math.max(0, avg(incongruentTimes) - avg(congruentTimes))}{" "}
                    ms
                  </div>
                </div>
              </div>
              <p className="text-xs text-[var(--text-primary)]">
                {illusion.takeaway}
              </p>
              <button
                type="button"
                onClick={startStroop}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" /> Retry
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: FALSE MEMORY (DRM) */}
      {illusion.type === "false_memory" && (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-4 space-y-4">
          {drmPhase === "idle" && (
            <button
              type="button"
              onClick={() => {
                setDrmWordIdx(0);
                setDrmSelected([]);
                setDrmPhase("flashing");
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-insight)] px-4 py-2 text-xs font-semibold text-[#111318] hover:opacity-90 cursor-pointer"
            >
              <Play className="h-3.5 w-3.5" /> Start 10-Word Memory Flash
            </button>
          )}

          {drmPhase === "flashing" && (
            <div className="py-6 text-center space-y-2">
              <div className="font-mono text-[11px] text-[var(--text-secondary)]">
                Word {drmWordIdx + 1} / {DRM_WORDS.length}
              </div>
              <div className="font-narrative text-3xl font-medium text-[var(--text-primary)]">
                {DRM_WORDS[drmWordIdx]}
              </div>
            </div>
          )}

          {drmPhase === "quiz" && (
            <div className="space-y-3">
              <p className="text-xs font-medium text-[var(--text-primary)]">
                Select every word you remember seeing in the list:
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {DRM_TEST_CHOICES.map((w) => {
                  const active = drmSelected.includes(w);
                  return (
                    <button
                      key={w}
                      type="button"
                      onClick={() =>
                        setDrmSelected((prev) =>
                          prev.includes(w)
                            ? prev.filter((x) => x !== w)
                            : [...prev, w]
                        )
                      }
                      className={cn(
                        "rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer",
                        active
                          ? "border-[var(--accent-cognitive)] bg-[var(--accent-cognitive)]/15 text-[var(--text-primary)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                      )}
                    >
                      {w}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setDrmPhase("done")}
                className="rounded-lg bg-[var(--accent-cognitive)] px-4 py-2 text-xs font-semibold text-[#111318] cursor-pointer"
              >
                Check My Memory
              </button>
            </div>
          )}

          {drmPhase === "done" && (
            <div className="space-y-2.5">
              <div className="font-mono text-xs text-[var(--accent-insight)]">
                {drmSelected.includes("SLEEP")
                  ? "Caught! You picked 'SLEEP' — the classic DRM false-memory lure (it was never shown)."
                  : "Sharp catch! You resisted 'SLEEP', which ~70% of people falsely remember seeing."}
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                {illusion.takeaway}
              </p>
              <button
                type="button"
                onClick={() => setDrmPhase("idle")}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" /> Reset
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE 3: CHANGE BLINDNESS */}
      {illusion.type === "change_blindness" && (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-4 space-y-4">
          {!cbRunning && !cbSpotted && (
            <button
              type="button"
              onClick={() => {
                setCbCycles(0);
                setCbSpotted(false);
                setCbRunning(true);
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-insight)] px-4 py-2 text-xs font-semibold text-[#111318] hover:opacity-90 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" /> Start Flicker Scene
            </button>
          )}

          {(cbRunning || cbSpotted) && (
            <div className="space-y-3">
              <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1">
                  <Timer className="h-3.5 w-3.5" /> Cycles: {cbCycles}
                </span>
                <span>{cbFrame === "blank" ? "Flicker..." : `Scene ${cbFrame}`}</span>
              </div>

              <div className="flex justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                <svg viewBox="0 0 280 120" className="h-32 w-full max-w-xs">
                  {cbFrame !== "blank" && (
                    <g>
                      {/* Room table & lamp */}
                      <rect
                        x="20"
                        y="85"
                        width="240"
                        height="8"
                        rx="2"
                        fill="var(--text-secondary)"
                      />
                      <rect
                        x="45"
                        y="45"
                        width="32"
                        height="40"
                        rx="4"
                        fill="var(--accent-cognitive)"
                        opacity="0.7"
                      />
                      <circle
                        cx="140"
                        cy="62"
                        r="16"
                        fill="var(--accent-insight)"
                        opacity="0.75"
                      />
                      {/* Prominent Cup/Object that vanishes in Frame B */}
                      {cbFrame === "A" && (
                        <rect
                          x="205"
                          y="55"
                          width="24"
                          height="30"
                          rx="3"
                          fill="var(--accent-limbic)"
                        />
                      )}
                    </g>
                  )}
                </svg>
              </div>

              {!cbSpotted ? (
                <button
                  type="button"
                  onClick={() => {
                    setCbSpotted(true);
                    setCbRunning(false);
                  }}
                  className="rounded-lg bg-[var(--accent-somatic)] px-4 py-2 text-xs font-semibold text-[#111318] cursor-pointer"
                >
                  I Spot What&apos;s Changing!
                </button>
              ) : (
                <div className="space-y-2">
                  <div className="font-mono text-xs text-[var(--accent-somatic)]">
                    Spotted in {cbCycles + 1} flicker cycle(s): the terracotta
                    block on the right disappears every other frame.
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {illusion.takeaway}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCbSpotted(false);
                      setCbCycles(0);
                      setCbRunning(true);
                    }}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" /> Replay
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

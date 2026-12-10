"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  type Node,
  type Edge,
  MarkerType,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  Network,
  ArrowRight,
  CheckCircle2,
  Route,
  Share2,
  Download,
  Copy,
  X,
} from "lucide-react";
import type {
  ConnectionStrength,
  Lesson,
  LessonConnection,
  Pillar,
} from "@/types/psychology";
import { useLearning } from "@/components/providers/LearningProvider";
import { cn, getAccentStyles } from "@/lib/utils";

interface NeuralKnowledgeMapProps {
  pillars: Pillar[];
  lessons: Lesson[];
  connections: LessonConnection[];
}

function getEdgeStrength(c: LessonConnection): ConnectionStrength {
  if (c.strength) return c.strength;
  if (c.relationType === "CONTRASTS_WITH") return "contrast";
  if (c.relationType === "TRIGGERS") return "strong";
  return "moderate";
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
      if (neighbor === targetId) {
        return [...path, neighbor];
      }
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push([...path, neighbor]);
      }
    }
  }
  return [];
}

export function NeuralKnowledgeMap({
  pillars,
  lessons,
  connections,
}: NeuralKnowledgeMapProps) {
  const { progressMap, hydrated } = useLearning();
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [pathStartId, setPathStartId] = useState<string>(
    lessons[0]?.id ?? ""
  );
  const [pathTargetId, setPathTargetId] = useState<string>(
    lessons[4]?.id ?? lessons[1]?.id ?? ""
  );
  const [activePath, setActivePath] = useState<string[]>([]);
  const [snapshotOpen, setSnapshotOpen] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const pillarById = useMemo(
    () => new Map(pillars.map((p) => [p.id, p])),
    [pillars]
  );

  const lessonById = useMemo(
    () => new Map(lessons.map((l) => [l.id, l])),
    [lessons]
  );

  const getMasteryTier = (lessonId: string) => {
    if (!hydrated) return "unseen" as const;
    const p = progressMap[lessonId];
    if (!p) return "unseen" as const;
    if (p.masteryLevel) return p.masteryLevel;
    if (p.depthReached >= 5) return "can_teach" as const;
    if (p.depthReached >= 3) return "understood" as const;
    return "learning" as const;
  };

  const pathSet = useMemo(() => new Set(activePath), [activePath]);

  const isEdgeOnPath = (a: string, b: string) => {
    for (let i = 0; i < activePath.length - 1; i++) {
      const u = activePath[i];
      const v = activePath[i + 1];
      if ((u === a && v === b) || (u === b && v === a)) return true;
    }
    return false;
  };

  const { nodes, edges } = useMemo(() => {
    const generatedNodes: Node[] = [];
    const pillarColumns = 3;

    pillars.forEach((pillar, pIdx) => {
      const col = pIdx % pillarColumns;
      const row = Math.floor(pIdx / pillarColumns);
      const baseX = col * 380 + 40;
      const baseY = row * 480 + 30;
      const accent = getAccentStyles(pillar.accentToken);

      generatedNodes.push({
        id: pillar.id,
        position: { x: baseX, y: baseY },
        data: { label: pillar.title },
        draggable: false,
        selectable: false,
        style: {
          background: "transparent",
          border: `1px dashed ${accent.hex}55`,
          color: accent.hex,
          fontSize: "11px",
          fontFamily: "var(--font-jetbrains), monospace",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          borderRadius: "8px",
          padding: "6px 12px",
          width: 240,
        },
      });

      const pillarLessons = lessons.filter((l) => l.pillarId === pillar.id);
      pillarLessons.forEach((lesson, lIdx) => {
        const tier = getMasteryTier(lesson.id);
        const onPath = pathSet.has(lesson.id);

        const ringStyle =
          tier === "can_teach"
            ? {
                border: "2px solid #D4A853",
                boxShadow: "0 0 0 3px rgba(212, 168, 83, 0.25)",
              }
            : tier === "understood"
            ? {
                border: "1.5px solid #6BA38F",
                boxShadow: "0 0 14px rgba(107, 163, 143, 0.28)",
              }
            : tier === "learning"
            ? {
                border: "1.5px solid #6B9BD2",
                boxShadow: "0 0 14px rgba(107, 155, 210, 0.25)",
              }
            : {
                border: "1px solid var(--border-subtle)",
                boxShadow: "none",
              };

        generatedNodes.push({
          id: lesson.id,
          position: {
            x: baseX + (lIdx % 2) * 30,
            y: baseY + 56 + lIdx * 92,
          },
          data: {
            label: lesson.title,
          },
          style: {
            background:
              tier !== "unseen" || onPath
                ? "var(--bg-elevated)"
                : "var(--bg-surface)",
            color:
              tier !== "unseen" || onPath
                ? "var(--text-primary)"
                : "var(--text-secondary)",
            ...ringStyle,
            outline: onPath ? "2px solid #D4A853" : undefined,
            borderRadius: "10px",
            padding: "10px 14px",
            fontSize: "12px",
            fontWeight: tier !== "unseen" || onPath ? 600 : 500,
            width: 240,
            cursor: "pointer",
          },
        });
      });
    });

    const generatedEdges: Edge[] = connections.map((c, idx) => {
      const strength = getEdgeStrength(c);
      const onPath = isEdgeOnPath(c.sourceLessonId, c.targetLessonId);
      const bothExplored =
        hydrated &&
        Boolean(progressMap[c.sourceLessonId]) &&
        Boolean(progressMap[c.targetLessonId]);

      const strokeColor = onPath
        ? "#D4A853"
        : strength === "contrast"
        ? "#D4A853"
        : c.relationType === "TRIGGERS"
        ? "#D97757"
        : "#6BA38F";

      return {
        id: `edge-${idx}-${c.sourceLessonId}-${c.targetLessonId}`,
        source: c.sourceLessonId,
        target: c.targetLessonId,
        label: c.relationType.replace("_", " "),
        animated: onPath || bothExplored,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: strokeColor,
        },
        style: {
          stroke: strokeColor,
          strokeWidth: onPath
            ? 3.2
            : strength === "strong"
            ? 2.4
            : 1.4,
          strokeDasharray: strength === "contrast" ? "5 4" : undefined,
          opacity: onPath ? 1 : bothExplored ? 0.85 : 0.45,
        },
        labelStyle: {
          fill: "var(--text-secondary)",
          fontSize: 9,
          fontFamily: "var(--font-jetbrains), monospace",
        },
        labelBgStyle: {
          fill: "var(--bg-canvas)",
          fillOpacity: 0.85,
        },
      };
    });

    return { nodes: generatedNodes, edges: generatedEdges };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pillars, lessons, connections, progressMap, hydrated, activePath]);

  const snapshotStats = useMemo(() => {
    const exploredCount = lessons.filter(
      (l) => getMasteryTier(l.id) !== "unseen"
    ).length;
    const pct = lessons.length
      ? Math.round((exploredCount / lessons.length) * 100)
      : 0;

    const counts = { unseen: 0, learning: 0, understood: 0, can_teach: 0 };
    const pillarCounts = new Map<string, number>();

    for (const l of lessons) {
      const t = getMasteryTier(l.id);
      counts[t]++;
      if (t !== "unseen") {
        pillarCounts.set(l.pillarId, (pillarCounts.get(l.pillarId) ?? 0) + 1);
      }
    }

    let strongestPillar = pillars[0]?.title ?? "The Emotional Brain";
    let maxP = -1;
    for (const [pid, cnt] of pillarCounts.entries()) {
      if (cnt > maxP) {
        maxP = cnt;
        strongestPillar = pillarById.get(pid)?.title ?? strongestPillar;
      }
    }

    return { exploredCount, pct, counts, strongestPillar };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessons, progressMap, hydrated, pillars, pillarById]);

  const handleDownloadSnapshotSvg = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="320" viewBox="0 0 640 320">
      <rect width="640" height="320" rx="16" fill="#111318"/>
      <rect x="20" y="20" width="600" height="280" rx="12" fill="#191D26" stroke="#222734"/>
      <text x="48" y="68" fill="#6B9BD2" font-family="monospace" font-size="13">HUMAN LAB · NEURAL KNOWLEDGE MAP</text>
      <text x="48" y="112" fill="#E6E2D8" font-family="serif" font-size="30">My Mind Map: ${snapshotStats.pct}% Explored</text>
      <text x="48" y="154" fill="#9BA3B4" font-family="sans-serif" font-size="16">Strongest Pillar: ${snapshotStats.strongestPillar}</text>
      <text x="48" y="198" fill="#6BA38F" font-family="monospace" font-size="14">Understood: ${snapshotStats.counts.understood}  |  Can Teach: ${snapshotStats.counts.can_teach}  |  Learning: ${snapshotStats.counts.learning}</text>
      <text x="48" y="256" fill="#D4A853" font-family="monospace" font-size="12">${snapshotStats.exploredCount} of ${lessons.length} pathways mapped</text>
    </svg>`;
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "human-lab-mind-map.svg";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopySummary = async () => {
    const text = `My Human Lab Mind Map: ${snapshotStats.pct}% Explored (${snapshotStats.exploredCount}/${lessons.length} pathways) · Strongest Pillar: ${snapshotStats.strongestPillar}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--accent-cognitive)]">
            <Network className="h-3.5 w-3.5" />
            NEURAL KNOWLEDGE GRAPH 2.0
          </div>
          <h1 className="font-narrative text-3xl font-medium tracking-tight text-[var(--text-primary)]">
            Connected Pathways Across 6 Pillars
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setSnapshotOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent-insight)]/40 bg-[var(--accent-insight)]/12 px-3.5 py-2 text-xs font-medium text-[var(--accent-insight)] hover:bg-[var(--accent-insight)]/20 cursor-pointer"
        >
          <Share2 className="h-3.5 w-3.5" /> Snapshot ({snapshotStats.pct}%)
        </button>
      </header>

      {/* Concept Path Finder Control Bar */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--accent-insight)]">
            <Route className="h-3.5 w-3.5" /> Concept Path Finder
          </span>

          <select
            value={pathStartId}
            onChange={(e) => setPathStartId(e.target.value)}
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-2 text-xs text-[var(--text-primary)] sm:w-auto sm:max-w-[230px]"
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
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-2 text-xs text-[var(--text-primary)] sm:w-auto sm:max-w-[230px]"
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
            className="rounded-lg bg-[var(--accent-cognitive)] px-3.5 py-1.5 text-xs font-semibold text-[#111318] hover:opacity-90 cursor-pointer"
          >
            Find Chain
          </button>

          {activePath.length > 0 && (
            <button
              type="button"
              onClick={() => setActivePath([])}
              className="font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {activePath.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[var(--border-subtle)] text-xs">
            {activePath.map((id, i) => (
              <React.Fragment key={id}>
                <Link
                  href={`/lessons/${lessonById.get(id)?.slug ?? ""}`}
                  className="rounded bg-[var(--bg-elevated)] px-2 py-0.5 text-[var(--text-primary)] hover:text-[var(--accent-cognitive)]"
                >
                  {lessonById.get(id)?.title}
                </Link>
                {i < activePath.length - 1 && (
                  <ArrowRight className="h-3 w-3 text-[var(--accent-insight)]" />
                )}
              </React.Fragment>
            ))}
          </div>
        )}
      </section>

      {/* Legends: Edge Weights & 4-Tier Mastery Rings */}
      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] text-[var(--text-secondary)]">
        <div className="flex flex-wrap gap-3">
          <span className="flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-[#D97757]" /> Strong Causal
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-[#6BA38F]" /> Moderate
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-0.5 w-4 border-t border-dashed border-[#D4A853]" />{" "}
            Contrasting
          </span>
        </div>
        <div className="flex flex-wrap gap-3">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border border-[var(--text-secondary)]" />{" "}
            Unseen
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-[#6B9BD2]" />{" "}
            Learning
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-[#6BA38F]" />{" "}
            Understood
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-[#D4A853]" />{" "}
            Can Teach It
          </span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 h-[400px] sm:h-[560px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            fitView
            onNodeClick={(_, node) => {
              const found = lessons.find((l) => l.id === node.id);
              if (found) setSelectedLesson(found);
            }}
          >
            <Background color="var(--border-subtle)" gap={24} />
            <Controls />
            <MiniMap
              nodeColor="var(--bg-elevated)"
              maskColor="rgba(17, 19, 24, 0.7)"
              style={{ background: "var(--bg-surface)" }}
            />
          </ReactFlow>
        </div>

        <div className="lg:col-span-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between">
          {selectedLesson ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--accent-cognitive)]">
                  {pillarById.get(selectedLesson.pillarId)?.title}
                </span>
                {getMasteryTier(selectedLesson.id) !== "unseen" && (
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent-somatic)]">
                    <CheckCircle2 className="h-3.5 w-3.5" />{" "}
                    {getMasteryTier(selectedLesson.id).replace("_", " ")}
                  </span>
                )}
              </div>
              <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                {selectedLesson.title}
              </h2>
              <p className="font-narrative text-sm leading-relaxed text-[var(--text-secondary)]">
                {selectedLesson.curiosityHook}
              </p>
              <div className="rounded-lg bg-[var(--bg-elevated)] p-3.5 space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-insight)]">
                  Core Circuit
                </span>
                <p className="font-mono text-xs text-[var(--text-primary)]">
                  {selectedLesson.coreExplanation.biologicalTrigger.circuit}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-2 text-sm text-[var(--text-secondary)]">
              <h2 className="text-base font-semibold text-[var(--text-primary)]">
                Select a Node
              </h2>
              <p>
                Click any lesson node on the Neural Knowledge Graph to inspect
                its curiosity hook, mastery tier, and connections.
              </p>
            </div>
          )}

          {selectedLesson && (
            <Link
              href={`/lessons/${selectedLesson.slug}`}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-cognitive)] px-4 py-2.5 text-sm font-medium text-[#111318] hover:opacity-90"
            >
              Open 5-Stage Lesson <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>

      {/* Shareable Map Snapshot Modal */}
      {snapshotOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-cognitive)]">
                Mind Map Snapshot
              </span>
              <button
                type="button"
                onClick={() => setSnapshotOpen(false)}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 space-y-3">
              <div className="font-narrative text-2xl font-medium text-[var(--text-primary)]">
                My Mind Map: {snapshotStats.pct}% Explored
              </div>
              <div className="text-xs text-[var(--text-secondary)]">
                Strongest Pillar:{" "}
                <strong className="text-[var(--accent-insight)]">
                  {snapshotStats.strongestPillar}
                </strong>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 font-mono text-[11px]">
                <div className="rounded bg-[var(--bg-surface)] p-2">
                  Learning: {snapshotStats.counts.learning}
                </div>
                <div className="rounded bg-[var(--bg-surface)] p-2 text-[var(--accent-somatic)]">
                  Understood: {snapshotStats.counts.understood}
                </div>
                <div className="rounded bg-[var(--bg-surface)] p-2 text-[var(--accent-insight)]">
                  Can Teach: {snapshotStats.counts.can_teach}
                </div>
                <div className="rounded bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)]">
                  Unseen: {snapshotStats.counts.unseen}
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleDownloadSnapshotSvg}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-cognitive)] px-3 py-2 text-xs font-semibold text-[#111318] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" /> Download SVG
              </button>
              <button
                type="button"
                onClick={handleCopySummary}
                className={cn(
                  "flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] cursor-pointer"
                )}
              >
                <Copy className="h-3.5 w-3.5" />{" "}
                {copiedSummary ? "Copied!" : "Copy Summary"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

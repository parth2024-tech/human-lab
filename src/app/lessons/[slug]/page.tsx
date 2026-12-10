import { notFound } from "next/navigation";
import {
  getLessonBySlug,
  getLessons,
  getLessonConnections,
  getPillars,
} from "@/lib/repository";
import { LessonEngine } from "@/components/lessons/LessonEngine";
import type { Lesson, RelationType } from "@/types/psychology";

export const dynamic = "force-dynamic";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [lesson, allLessons, pillars, allConnections] = await Promise.all([
    getLessonBySlug(slug),
    getLessons(),
    getPillars(),
    getLessonConnections(),
  ]);

  if (!lesson) {
    notFound();
  }

  const pillar = pillars.find((p) => p.id === lesson.pillarId);
  const lessonMap = new Map(allLessons.map((l) => [l.id, l]));

  const connectedItems: { lesson: Lesson; relationType: RelationType }[] = [];
  for (const conn of allConnections) {
    if (conn.sourceLessonId === lesson.id) {
      const target = lessonMap.get(conn.targetLessonId);
      if (target) {
        connectedItems.push({
          lesson: target,
          relationType: conn.relationType,
        });
      }
    }
  }

  // Ensure up to 3 connected pathways
  if (connectedItems.length < 3) {
    for (const candidate of allLessons) {
      if (
        candidate.id !== lesson.id &&
        !connectedItems.some((c) => c.lesson.id === candidate.id)
      ) {
        connectedItems.push({
          lesson: candidate,
          relationType: "CONTRASTS_WITH",
        });
      }
      if (connectedItems.length >= 3) break;
    }
  }

  return (
    <LessonEngine
      lesson={lesson}
      pillar={pillar}
      connections={connectedItems.slice(0, 3)}
    />
  );
}

import { getDb } from "@/db";
import {
  pillars,
  lessons,
  lessonConnections,
  bodyCascades,
} from "@/db/schema";
import {
  ALL_SEED_LESSONS,
  ALL_BODY_CASCADES,
  SEED_PILLARS,
  SEED_CONNECTIONS,
  SEED_BOOKS,
  SEED_CROSS_BOOK_BRIDGES,
} from "@/data";
import type {
  Pillar,
  Lesson,
  LessonConnection,
  BodyCascade,
  AccentToken,
  EvidenceTier,
  RelationType,
  ConnectionStrength,
  BookHub,
  CrossBookBridge,
} from "@/types/psychology";
import { asc } from "drizzle-orm";

// In-memory store for custom studio-published lessons when running without Postgres
const runtimeLessons: Lesson[] = [...ALL_SEED_LESSONS];
const runtimeConnections: LessonConnection[] = [...SEED_CONNECTIONS];

export async function getPillars(): Promise<Pillar[]> {
  const db = getDb();
  if (db) {
    try {
      const rows = await db
        .select()
        .from(pillars)
        .orderBy(asc(pillars.sortOrder));
      if (rows.length > 0) {
        return rows.map((r) => ({
          id: r.id,
          slug: r.slug,
          title: r.title,
          description: r.description,
          accentToken: r.accentToken as AccentToken,
          sortOrder: r.sortOrder,
        }));
      }
    } catch {
      // Fallback to local seed
    }
  }
  return SEED_PILLARS;
}

export async function getLessons(): Promise<Lesson[]> {
  const db = getDb();
  if (db) {
    try {
      const rows = await db.select().from(lessons);
      if (rows.length > 0) {
        return rows.map((r) => ({
          id: r.id,
          pillarId: r.pillarId,
          slug: r.slug,
          title: r.title,
          curiosityHook: r.curiosityHook,
          evidenceTier: r.evidenceTier as EvidenceTier,
          storyStage: r.storyStage,
          coreExplanation: r.coreExplanation,
          depthDrawers: r.depthDrawers,
          scenarios: r.scenarios,
          causal_timeline: r.causalTimeline ?? undefined,
          visual_experiment: r.visualExperiment ?? undefined,
          status: (r.status === "draft" ? "draft" : "published") as
            | "published"
            | "draft",
          readingMinutes: 5,
          createdAt: r.createdAt.toISOString(),
        }));
      }
    } catch {
      // Fallback to local seed
    }
  }
  return runtimeLessons;
}

export async function getLessonBySlug(slug: string): Promise<Lesson | null> {
  const all = await getLessons();
  return all.find((l) => l.slug === slug) ?? null;
}

export async function getLessonConnections(): Promise<LessonConnection[]> {
  const db = getDb();
  if (db) {
    try {
      const rows = await db.select().from(lessonConnections);
      if (rows.length > 0) {
        return rows.map((r) => ({
          sourceLessonId: r.sourceLessonId,
          targetLessonId: r.targetLessonId,
          relationType: r.relationType as RelationType,
          strength: (r.strength as ConnectionStrength) ?? "moderate",
        }));
      }
    } catch {
      // Fallback to local seed
    }
  }
  return runtimeConnections;
}

export async function getBooks(): Promise<BookHub[]> {
  return SEED_BOOKS;
}

export async function getBookBySlug(slug: string): Promise<BookHub | null> {
  return SEED_BOOKS.find((b) => b.slug === slug) ?? null;
}

export async function getCrossBookBridges(): Promise<CrossBookBridge[]> {
  return SEED_CROSS_BOOK_BRIDGES;
}

export async function getBodyCascades(): Promise<BodyCascade[]> {
  const db = getDb();
  if (db) {
    try {
      const rows = await db.select().from(bodyCascades);
      if (rows.length > 0) {
        return rows.map((r) => ({
          id: r.id,
          emotionSlug: r.emotionSlug,
          title: r.title,
          summary: r.summary,
          defaultMode: r.timelineSteps[0]?.mode ?? "sympathetic",
          timelineSteps: r.timelineSteps,
        }));
      }
    } catch {
      // Fallback to local seed
    }
  }
  return ALL_BODY_CASCADES;
}

export async function saveLesson(lesson: Lesson): Promise<Lesson> {
  const db = getDb();
  if (db) {
    try {
      await db
        .insert(lessons)
        .values({
          id: lesson.id,
          pillarId: lesson.pillarId,
          slug: lesson.slug,
          title: lesson.title,
          curiosityHook: lesson.curiosityHook,
          evidenceTier: lesson.evidenceTier,
          storyStage: lesson.storyStage,
          coreExplanation: lesson.coreExplanation,
          depthDrawers: lesson.depthDrawers,
          scenarios: lesson.scenarios,
          causalTimeline: lesson.causal_timeline ?? null,
          visualExperiment: lesson.visual_experiment ?? null,
          status: lesson.status,
        })
        .onConflictDoUpdate({
          target: lessons.slug,
          set: {
            title: lesson.title,
            curiosityHook: lesson.curiosityHook,
            storyStage: lesson.storyStage,
            coreExplanation: lesson.coreExplanation,
            depthDrawers: lesson.depthDrawers,
            scenarios: lesson.scenarios,
            causalTimeline: lesson.causal_timeline ?? null,
            visualExperiment: lesson.visual_experiment ?? null,
            status: lesson.status,
          },
        });
      return lesson;
    } catch {
      // Fall back to runtime memory
    }
  }

  const idx = runtimeLessons.findIndex((l) => l.slug === lesson.slug);
  if (idx >= 0) {
    runtimeLessons[idx] = lesson;
  } else {
    runtimeLessons.push(lesson);
  }

  // Auto-link to first lesson in same pillar if no connection exists
  const samePillar = runtimeLessons.find(
    (l) => l.pillarId === lesson.pillarId && l.id !== lesson.id
  );
  if (
    samePillar &&
    !runtimeConnections.some((c) => c.sourceLessonId === lesson.id)
  ) {
    runtimeConnections.push({
      sourceLessonId: lesson.id,
      targetLessonId: samePillar.id,
      relationType: "TRIGGERS",
    });
  }

  return lesson;
}

export async function seedDatabaseIfEmpty(): Promise<{ seeded: boolean }> {
  const db = getDb();
  if (!db) return { seeded: false };

  const existing = await db.select().from(pillars);
  if (existing.length > 0) return { seeded: false };

  for (const p of SEED_PILLARS) {
    await db.insert(pillars).values({
      id: p.id,
      slug: p.slug,
      title: p.title,
      description: p.description,
      accentToken: p.accentToken,
      sortOrder: p.sortOrder,
    });
  }

  for (const l of ALL_SEED_LESSONS) {
    await db.insert(lessons).values({
      id: l.id,
      pillarId: l.pillarId,
      slug: l.slug,
      title: l.title,
      curiosityHook: l.curiosityHook,
      evidenceTier: l.evidenceTier,
      storyStage: l.storyStage,
      coreExplanation: l.coreExplanation,
      depthDrawers: l.depthDrawers,
      scenarios: l.scenarios,
      causalTimeline: l.causal_timeline ?? null,
      visualExperiment: l.visual_experiment ?? null,
      status: l.status,
    });
  }

  for (const c of SEED_CONNECTIONS) {
    await db.insert(lessonConnections).values({
      sourceLessonId: c.sourceLessonId,
      targetLessonId: c.targetLessonId,
      relationType: c.relationType,
    });
  }

  for (const b of ALL_BODY_CASCADES) {
    await db.insert(bodyCascades).values({
      id: b.id,
      emotionSlug: b.emotionSlug,
      title: b.title,
      summary: b.summary,
      timelineSteps: b.timelineSteps,
    });
  }

  return { seeded: true };
}

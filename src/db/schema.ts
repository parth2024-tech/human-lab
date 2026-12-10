import {
  pgTable,
  text,
  integer,
  jsonb,
  timestamp,
  boolean,
  primaryKey,
  vector,
  uuid,
} from "drizzle-orm/pg-core";
import type {
  StoryStage,
  CoreExplanation,
  DepthDrawers,
  ScenarioCheck,
  BodyCascadeStep,
  CausalTimelineEntry,
  VisualExperiment,
  ResearcherCard,
  ExpertDebate,
  InteractiveIllusion,
  BookCheatSheetItem,
  BookQuote,
} from "@/types/psychology";

export const pillars = pgTable("pillars", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  accentToken: text("accent_token").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const lessons = pgTable("lessons", {
  id: text("id").primaryKey(),
  pillarId: text("pillar_id")
    .notNull()
    .references(() => pillars.id, { onDelete: "cascade" }),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  curiosityHook: text("curiosity_hook").notNull(),
  evidenceTier: text("evidence_tier").notNull(),
  storyStage: jsonb("story_stage").$type<StoryStage>().notNull(),
  coreExplanation: jsonb("core_explanation").$type<CoreExplanation>().notNull(),
  depthDrawers: jsonb("depth_drawers").$type<DepthDrawers>().notNull(),
  scenarios: jsonb("scenarios").$type<ScenarioCheck[]>().notNull(),
  causalTimeline: jsonb("causal_timeline").$type<CausalTimelineEntry[]>(),
  visualExperiment: jsonb("visual_experiment").$type<VisualExperiment>(),
  evidenceLevel: text("evidence_level").default("replicated"),
  evidenceReason: text("evidence_reason"),
  researcherCards: jsonb("researcher_cards").$type<ResearcherCard[]>(),
  expertDebate: jsonb("expert_debate").$type<ExpertDebate>(),
  interactiveIllusion: jsonb("interactive_illusion").$type<InteractiveIllusion>(),
  isClinicalTopic: boolean("is_clinical_topic").default(false),
  status: text("status").notNull().default("published"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const lessonConnections = pgTable(
  "lesson_connections",
  {
    sourceLessonId: text("source_lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "cascade" }),
    targetLessonId: text("target_lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "cascade" }),
    relationType: text("relation_type").notNull(), // TRIGGERS | REGULATED_BY | CONTRASTS_WITH
    strength: text("strength").notNull().default("moderate"), // strong | moderate | contrast
  },
  (table) => [primaryKey({ columns: [table.sourceLessonId, table.targetLessonId] })]
);

export const books = pgTable("books", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  author: text("author").notNull(),
  year: integer("year").notNull(),
  pillarFocus: text("pillar_focus").notNull(),
  coreThesis: text("core_thesis").notNull(),
  cheatSheet: jsonb("cheat_sheet").$type<BookCheatSheetItem[]>().notNull(),
  relatedLessonSlugs: jsonb("related_lesson_slugs").$type<string[]>().notNull(),
  quotes: jsonb("quotes").$type<BookQuote[]>().notNull(),
});

export const bodyCascades = pgTable("body_cascades", {
  id: text("id").primaryKey(),
  emotionSlug: text("emotion_slug").notNull().unique(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  timelineSteps: jsonb("timeline_steps").$type<BodyCascadeStep[]>().notNull(),
});

export const documents = pgTable("documents", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  sourceType: text("source_type").notNull(),
  authorOrDoi: text("author_or_doi"),
  fileUrl: text("file_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const documentChunks = pgTable("document_chunks", {
  id: uuid("id").defaultRandom().primaryKey(),
  documentId: uuid("document_id")
    .notNull()
    .references(() => documents.id, { onDelete: "cascade" }),
  pageNumber: integer("page_number").notNull().default(1),
  content: text("content").notNull(),
  embedding: vector("embedding", { dimensions: 768 }),
});

export const userProgress = pgTable("user_progress", {
  lessonId: text("lesson_id")
    .primaryKey()
    .references(() => lessons.id, { onDelete: "cascade" }),
  isBookmarked: boolean("is_bookmarked").notNull().default(false),
  depthReached: integer("depth_reached").notNull().default(1),
  lastViewedAt: timestamp("last_viewed_at").defaultNow().notNull(),
  nextRecallAt: timestamp("next_recall_at"),
  personalNotes: text("personal_notes").notNull().default(""),
  masteryLevel: text("mastery_level").notNull().default("learning"),
  predictionChoice: text("prediction_choice"),
  experimentOutcome: text("experiment_outcome"),
});

export const mythGraveyard = pgTable("myth_graveyard", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  mythTitle: text("myth_title").notNull(),
  viralClaim: text("viral_claim").notNull(),
  whyItSpread: text("why_it_spread").notNull(),
  whyItCollapsed: text("why_it_collapsed").notNull(),
  whatIsTrueInstead: text("what_is_true_instead").notNull(),
  pillarId: text("pillar_id").references(() => pillars.id),
});

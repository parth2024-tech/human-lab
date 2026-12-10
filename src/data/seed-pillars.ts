import type { Pillar, LessonConnection } from "@/types/psychology";

export const SEED_PILLARS: Pillar[] = [
  {
    id: "pillar-emotional-brain",
    slug: "emotional-brain",
    title: "The Emotional Brain",
    description:
      "Core & social emotions (shame, guilt, jealousy, awe), emotional hijacking vs. cognitive reappraisal, and emotional granularity.",
    accentToken: "cerulean",
    sortOrder: 1,
  },
  {
    id: "pillar-neural-engine",
    slug: "neural-engine",
    title: "Neural Engine",
    description:
      "Brain networks (salience, default mode, executive), neuromodulators (dopamine, serotonin, cortisol), attention, and cognitive biases.",
    accentToken: "cerulean",
    sortOrder: 2,
  },
  {
    id: "pillar-mind-body-loop",
    slug: "mind-body-loop",
    title: "The Mind-Body Loop",
    description:
      "Autonomic nervous system, interoception, fight/flight/freeze/fawn, gut-brain axis, blushing, trembling, and threat detection.",
    accentToken: "terracotta",
    sortOrder: 3,
  },
  {
    id: "pillar-behavior-habits",
    slug: "behavior-habits",
    title: "Human Behavior & Habits",
    description:
      "Motivation, habit loops, social influence, conformity, impression management, and evidence-based nonverbal micro-behaviors.",
    accentToken: "amber",
    sortOrder: 4,
  },
  {
    id: "pillar-social-bonds",
    slug: "social-bonds",
    title: "Social Bonds & Relationships",
    description:
      "Attachment styles, romantic attraction, trust, empathy vs. perspective-taking, conflict repair, and rejection sensitivity.",
    accentToken: "terracotta",
    sortOrder: 5,
  },
  {
    id: "pillar-altered-states",
    slug: "altered-states",
    title: "Altered States, Rest & Clinical Spectra",
    description:
      "REM/NREM sleep, dreaming, circadian biology, subconscious heuristics, burnout, and scientifically framed mental health spectra.",
    accentToken: "sage",
    sortOrder: 6,
  },
];

export const SEED_CONNECTIONS: LessonConnection[] = [
  {
    sourceLessonId: "lesson-heart-races-before-speak",
    targetLessonId: "lesson-freeze-response",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-heart-races-before-speak",
    targetLessonId: "lesson-replay-2am",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-heart-races-before-speak",
    targetLessonId: "lesson-body-language-myths",
    relationType: "CONTRASTS_WITH",
  },
  {
    sourceLessonId: "lesson-dopamine-wanting-not-liking",
    targetLessonId: "lesson-habit-loop-wiring",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-dopamine-wanting-not-liking",
    targetLessonId: "lesson-anxious-avoidant-loops",
    relationType: "REGULATED_BY",
  },
  {
    sourceLessonId: "lesson-social-rejection-pain",
    targetLessonId: "lesson-anxious-avoidant-loops",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-social-rejection-pain",
    targetLessonId: "lesson-replay-2am",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-freeze-response",
    targetLessonId: "lesson-heart-races-before-speak",
    relationType: "CONTRASTS_WITH",
  },
  {
    sourceLessonId: "lesson-replay-2am",
    targetLessonId: "lesson-social-rejection-pain",
    relationType: "REGULATED_BY",
  },
  {
    sourceLessonId: "lesson-habit-loop-wiring",
    targetLessonId: "lesson-dopamine-wanting-not-liking",
    relationType: "REGULATED_BY",
  },
  {
    sourceLessonId: "lesson-body-language-myths",
    targetLessonId: "lesson-heart-races-before-speak",
    relationType: "CONTRASTS_WITH",
  },
  {
    sourceLessonId: "lesson-anxious-avoidant-loops",
    targetLessonId: "lesson-social-rejection-pain",
    relationType: "REGULATED_BY",
  },
  {
    sourceLessonId: "lesson-testosterone-status",
    targetLessonId: "lesson-hierarchy-chronic-stress",
    relationType: "CONTRASTS_WITH",
  },
  {
    sourceLessonId: "lesson-testosterone-status",
    targetLessonId: "lesson-decision-fatigue",
    relationType: "REGULATED_BY",
  },
  {
    sourceLessonId: "lesson-oxytocin-us-vs-them",
    targetLessonId: "lesson-moral-disgust",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-oxytocin-us-vs-them",
    targetLessonId: "lesson-anxious-avoidant-loops",
    relationType: "CONTRASTS_WITH",
  },
  {
    sourceLessonId: "lesson-moral-disgust",
    targetLessonId: "lesson-social-rejection-pain",
    relationType: "CONTRASTS_WITH",
  },
  {
    sourceLessonId: "lesson-decision-fatigue",
    targetLessonId: "lesson-habit-loop-wiring",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-hierarchy-chronic-stress",
    targetLessonId: "lesson-neuroplasticity-amygdala",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-neuroplasticity-amygdala",
    targetLessonId: "lesson-freeze-response",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-neuroplasticity-amygdala",
    targetLessonId: "lesson-decision-fatigue",
    relationType: "REGULATED_BY",
  },
  {
    sourceLessonId: "lesson-refractory-period",
    targetLessonId: "lesson-neuroplasticity-amygdala",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-refractory-period",
    targetLessonId: "lesson-heart-races-before-speak",
    relationType: "CONTRASTS_WITH",
  },
  {
    sourceLessonId: "lesson-duchenne-smile",
    targetLessonId: "lesson-body-language-myths",
    relationType: "CONTRASTS_WITH",
  },
  {
    sourceLessonId: "lesson-microexpressions-leaks",
    targetLessonId: "lesson-body-language-myths",
    relationType: "REGULATED_BY",
  },
  {
    sourceLessonId: "lesson-microexpressions-leaks",
    targetLessonId: "lesson-heart-races-before-speak",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-moral-disgust-contempt",
    targetLessonId: "lesson-anxious-avoidant-loops",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-moral-disgust-contempt",
    targetLessonId: "lesson-moral-disgust",
    relationType: "CONTRASTS_WITH",
  },
  {
    sourceLessonId: "lesson-body-budgeting-interoception",
    targetLessonId: "lesson-emotional-granularity",
    relationType: "REGULATED_BY",
  },
  {
    sourceLessonId: "lesson-emotional-granularity",
    targetLessonId: "lesson-refractory-period",
    relationType: "REGULATED_BY",
  },
  {
    sourceLessonId: "lesson-adolescent-early-20s-brain",
    targetLessonId: "lesson-dopamine-wanting-not-liking",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-obedience-conformity-context",
    targetLessonId: "lesson-oxytocin-us-vs-them",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-strategic-silence",
    targetLessonId: "lesson-body-language-myths",
    relationType: "CONTRASTS_WITH",
  },
  {
    sourceLessonId: "lesson-scarcity-absence-value",
    targetLessonId: "lesson-dopamine-wanting-not-liking",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-never-outshine-status-threat",
    targetLessonId: "lesson-testosterone-status",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-emotional-composure-leverage",
    targetLessonId: "lesson-refractory-period",
    relationType: "REGULATED_BY",
  },
  {
    sourceLessonId: "lesson-system1-system2",
    targetLessonId: "lesson-decision-fatigue",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-loss-aversion",
    targetLessonId: "lesson-social-rejection-pain",
    relationType: "CONTRASTS_WITH",
  },
  {
    sourceLessonId: "lesson-two-minute-rule-friction",
    targetLessonId: "lesson-habit-loop-wiring",
    relationType: "REGULATED_BY",
  },
  {
    sourceLessonId: "lesson-us-vs-them-150ms",
    targetLessonId: "lesson-oxytocin-us-vs-them",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-interview-mind-blank",
    targetLessonId: "lesson-heart-races-before-speak",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-interview-peak-end",
    targetLessonId: "lesson-system1-system2",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-interview-reading-interviewer",
    targetLessonId: "lesson-body-language-myths",
    relationType: "CONTRASTS_WITH",
  },
  {
    sourceLessonId: "lesson-interview-framing-anchor",
    targetLessonId: "lesson-strategic-silence",
    relationType: "REGULATED_BY",
  },
  {
    sourceLessonId: "lesson-gut-brain-enteric-axis",
    targetLessonId: "lesson-heart-races-before-speak",
    relationType: "TRIGGERS",
  },
  {
    sourceLessonId: "lesson-active-listening-perception-check",
    targetLessonId: "lesson-anxious-avoidant-loops",
    relationType: "REGULATED_BY",
  },
  {
    sourceLessonId: "lesson-strawman-false-dilemma",
    targetLessonId: "lesson-system1-system2",
    relationType: "CONTRASTS_WITH",
  },
  {
    sourceLessonId: "lesson-star-story-memory-science",
    targetLessonId: "lesson-interview-framing-anchor",
    relationType: "TRIGGERS",
  },
];

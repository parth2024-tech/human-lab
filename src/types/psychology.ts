export type AccentToken = "cerulean" | "terracotta" | "sage" | "amber";

export type EvidenceTier =
  | "ESTABLISHED_CONSENSUS"
  | "ACTIVE_DEBATE"
  | "MYTH_CHECK";

export type EvidenceLevel =
  | "replicated"
  | "single_study"
  | "disputed"
  | "debunked";

export interface MicroExperiment {
  title: string;
  instruction: string;
  duration_label: string;
  what_to_notice: string;
}

export interface ResearcherCard {
  name: string;
  role_bio: string;
  book_or_paper: string;
  chapter_or_year: string;
}

export interface ExpertDebate {
  topic: string;
  side_a: { theorist: string; stance: string };
  side_b: { theorist: string; stance: string };
  synthesis: string;
}

export interface InteractiveIllusion {
  type: "stroop" | "change_blindness" | "false_memory";
  title: string;
  prompt: string;
  takeaway: string;
}

export type RelationType = "TRIGGERS" | "REGULATED_BY" | "CONTRASTS_WITH";

export type ConnectionStrength = "strong" | "moderate" | "contrast";

export interface BookCheatSheetItem {
  section: string;
  key_idea: string;
  mechanism: string;
  everyday_takeaway: string;
}

export interface BookQuote {
  id: string;
  text: string;
  chapter: string;
  page_or_context: string;
}

export interface BookHub {
  id: string;
  slug: string;
  title: string;
  author: string;
  year: number;
  pillar_focus: string;
  core_thesis: string;
  cheat_sheet: BookCheatSheetItem[];
  related_lesson_slugs: string[];
  quotes: BookQuote[];
}

export interface CrossBookBridge {
  id: string;
  book_a_slug: string;
  book_b_slug: string;
  question: string;
  synthesis: string;
  linked_lesson_slugs: string[];
}

export type CausalHorizon =
  | "1 Second"
  | "Minutes"
  | "Hours–Days"
  | "Months–Years"
  | "Evolutionary";

export interface CausalTimelineEntry {
  horizon: CausalHorizon;
  system: string;
  mechanism: string;
}

export interface VisualExperiment {
  title: string;
  isolatedPrompt: string;
  experimentType: "context_zoom_out" | "face_muscle_mixer";
  guessOptions: { id: string; label: string }[];
  revealTitle: string;
  revealExplanation: string;
}

export interface Pillar {
  id: string;
  slug: string;
  title: string;
  description: string;
  accentToken: AccentToken;
  sortOrder: number;
}

export interface StoryOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface StoryStage {
  scene: string;
  question: string;
  options: StoryOption[];
}

export interface CoreExplanation {
  psychologicalMechanism: {
    title: string;
    summary: string;
    keyShift: string;
  };
  biologicalTrigger: {
    title: string;
    summary: string;
    circuit: string;
    neurotransmitters: string[];
    latency: string;
  };
}

export interface DepthDrawers {
  underTheHood: {
    circuits: string[];
    neurochemistry: { name: string; role: string }[];
    evolutionaryPurpose: string;
  };
  everydayMirrors: {
    relationships: string;
    collegeOrWork: string;
    socialSituations: string;
  };
  labEvidence: {
    confidence: EvidenceTier;
    confidenceSummary: string;
    studies: {
      citation: string;
      finding: string;
      year: number;
      doiOrUrl?: string;
    }[];
  };
}

export interface ScenarioOption {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation: string;
}

export interface ScenarioCheck {
  id: string;
  dilemma: string;
  options: ScenarioOption[];
}

export interface Lesson {
  id: string;
  pillarId: string;
  slug: string;
  title: string;
  curiosityHook: string;
  evidenceTier: EvidenceTier;
  storyStage: StoryStage;
  coreExplanation: CoreExplanation;
  depthDrawers: DepthDrawers;
  scenarios: ScenarioCheck[];
  causal_timeline?: CausalTimelineEntry[];
  visual_experiment?: VisualExperiment;
  evidence_level?: EvidenceLevel;
  evidence_reason?: string;
  micro_experiment?: MicroExperiment;
  read_time_seconds?: number;
  is_clinical_topic?: boolean;
  researcher_cards?: ResearcherCard[];
  expert_debate?: ExpertDebate;
  interactive_illusion?: InteractiveIllusion;
  status: "published" | "draft";
  readingMinutes: number;
  createdAt: string;
}

export interface LessonConnection {
  sourceLessonId: string;
  targetLessonId: string;
  relationType: RelationType;
  strength?: ConnectionStrength;
}

export type BodyOrganId =
  | "amygdala"
  | "hypothalamus"
  | "pfc"
  | "vagus"
  | "heart"
  | "lungs"
  | "sweat_glands"
  | "gut"
  | "muscles";

export interface ActiveOrganEffect {
  organId: BodyOrganId;
  organName: string;
  neurotransmitter: string;
  physiologicalEffect: string;
  evolutionaryReason: string;
  intensity: number; // 0.1 to 1.0
}

export interface BodyCascadeStep {
  timeLabel: string;
  timeSeconds: number;
  mode: "sympathetic" | "parasympathetic";
  headline: string;
  summary: string;
  activeOrgans: ActiveOrganEffect[];
}

export interface BodyCascade {
  id: string;
  emotionSlug: string;
  title: string;
  summary: string;
  defaultMode: "sympathetic" | "parasympathetic";
  timelineSteps: BodyCascadeStep[];
  comparison_profile?: {
    triggerEvent: string;
    anxious_sensitized: BodyCascadeStep[];
    calm_regulated: BodyCascadeStep[];
  };
}

export interface UserProgress {
  lessonId: string;
  isBookmarked: boolean;
  depthReached: number; // 1 to 5
  lastViewedAt: string;
  nextRecallAt: string | null;
  personalNotes: string;
  predictionChoice?: string;
  experimentOutcome?: "worked" | "partial" | "not_yet";
  masteryLevel?: "unseen" | "learning" | "understood" | "can_teach";
}

export interface TutorResponse {
  relatableMirror: string;
  simpleExplanation: string;
  underTheHood: {
    networks: string[];
    neurochemistry: string[];
    cognitiveBias: string;
    confidence: EvidenceTier;
  };
  exploreNext: {
    label: string;
    href?: string;
    prompt?: string;
  }[];
  isCrisisFallback?: boolean;
}

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type {
  AccentToken,
  EvidenceLevel,
  EvidenceTier,
  Lesson,
  MicroExperiment,
  ResearcherCard,
  ExpertDebate,
  InteractiveIllusion,
} from "@/types/psychology";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const BREATH_EASE = [0.22, 1, 0.36, 1] as const;

export function getAccentStyles(token: AccentToken) {
  switch (token) {
    case "cerulean":
      return {
        text: "text-[var(--accent-cognitive)]",
        bg: "bg-[var(--accent-cognitive)]/12",
        border: "border-[var(--accent-cognitive)]/30",
        dot: "bg-[var(--accent-cognitive)]",
        hex: "#6B9BD2",
      };
    case "terracotta":
      return {
        text: "text-[var(--accent-limbic)]",
        bg: "bg-[var(--accent-limbic)]/12",
        border: "border-[var(--accent-limbic)]/30",
        dot: "bg-[var(--accent-limbic)]",
        hex: "#D97757",
      };
    case "sage":
      return {
        text: "text-[var(--accent-somatic)]",
        bg: "bg-[var(--accent-somatic)]/12",
        border: "border-[var(--accent-somatic)]/30",
        dot: "bg-[var(--accent-somatic)]",
        hex: "#6BA38F",
      };
    case "amber":
      return {
        text: "text-[var(--accent-insight)]",
        bg: "bg-[var(--accent-insight)]/12",
        border: "border-[var(--accent-insight)]/30",
        dot: "bg-[var(--accent-insight)]",
        hex: "#D4A853",
      };
  }
}

export function getEvidenceMeta(tier: EvidenceTier) {
  switch (tier) {
    case "ESTABLISHED_CONSENSUS":
      return {
        label: "ESTABLISHED CONSENSUS",
        shortLabel: "Consensus",
        colorClass:
          "text-[var(--accent-somatic)] bg-[var(--accent-somatic)]/12 border-[var(--accent-somatic)]/30",
      };
    case "ACTIVE_DEBATE":
      return {
        label: "ACTIVE DEBATE / NUANCED",
        shortLabel: "Nuanced",
        colorClass:
          "text-[var(--accent-cognitive)] bg-[var(--accent-cognitive)]/12 border-[var(--accent-cognitive)]/30",
      };
    case "MYTH_CHECK":
      return {
        label: "MYTH CHECK",
        shortLabel: "Myth Check",
        colorClass:
          "text-[var(--accent-insight)] bg-[var(--accent-insight)]/12 border-[var(--accent-insight)]/30",
      };
  }
}

export function getLessonEvidenceLevel(lesson: Lesson): {
  level: EvidenceLevel;
  reason: string;
} {
  if (lesson.evidence_level && lesson.evidence_reason) {
    return { level: lesson.evidence_level, reason: lesson.evidence_reason };
  }
  switch (lesson.evidenceTier) {
    case "ESTABLISHED_CONSENSUS":
      return {
        level: "replicated",
        reason: lesson.depthDrawers.labEvidence.confidenceSummary,
      };
    case "ACTIVE_DEBATE":
      return {
        level: "disputed",
        reason: lesson.depthDrawers.labEvidence.confidenceSummary,
      };
    case "MYTH_CHECK":
      return {
        level: "debunked",
        reason: lesson.depthDrawers.labEvidence.confidenceSummary,
      };
  }
}

export function getLessonMicroExperiment(lesson: Lesson): MicroExperiment {
  if (lesson.micro_experiment) {
    return lesson.micro_experiment;
  }
  return {
    title: "60-Second Real-World Check",
    instruction: lesson.coreExplanation.psychologicalMechanism.keyShift,
    duration_label: "60 sec",
    what_to_notice:
      "Notice the physical shift (heart rate, tension, or urge) before you act on it.",
  };
}

export function isClinicalLesson(lesson: Lesson): boolean {
  if (lesson.is_clinical_topic !== undefined) return lesson.is_clinical_topic;
  return (
    lesson.pillarId === "pillar-altered-states" ||
    lesson.slug.includes("freeze") ||
    lesson.slug.includes("chronic-stress")
  );
}

export function getLessonIllusion(lesson: Lesson): InteractiveIllusion | null {
  if (lesson.interactive_illusion) return lesson.interactive_illusion;

  if (
    lesson.id === "lesson-decision-fatigue" ||
    lesson.id === "lesson-emotional-composure-leverage"
  ) {
    return {
      type: "stroop",
      title: "Brain vs. Reality: Stroop Interference Timer",
      prompt:
        "Click the INK COLOR (not the word!) as fast as you can across 6 rounds. Feel your prefrontal brake work when word meaning conflicts with ink color.",
      takeaway:
        "That extra millisecond delay on mismatched rounds is your dorsolateral prefrontal cortex actively inhibiting an automated reading habit.",
    };
  }

  if (
    lesson.id === "lesson-replay-2am" ||
    lesson.id === "lesson-neuroplasticity-amygdala"
  ) {
    return {
      type: "false_memory",
      title: "Brain vs. Reality: DRM False Memory Lure",
      prompt:
        "Watch 10 words flash for 1.5 seconds each, then pick which words you actually saw.",
      takeaway:
        "Most learners confidently 'remember' seeing the word SLEEP—even though it never appeared. Memory is reconstructive, not a video camera.",
    };
  }

  if (
    lesson.id === "lesson-body-language-myths" ||
    lesson.id === "lesson-microexpressions-leaks"
  ) {
    return {
      type: "change_blindness",
      title: "Brain vs. Reality: Change Blindness Flicker",
      prompt:
        "Watch the alternating room scenes separated by a brief flicker. Click the button the instant you spot what disappears.",
      takeaway:
        "Because a brief visual interruption masks motion transients, your selective attention misses huge changes right in front of your eyes.",
    };
  }

  return null;
}

export function getLessonResearcherCards(lesson: Lesson): ResearcherCard[] {
  if (lesson.researcher_cards && lesson.researcher_cards.length > 0) {
    return lesson.researcher_cards;
  }

  const map: Record<string, ResearcherCard[]> = {
    "lesson-heart-races-before-speak": [
      {
        name: "Joseph LeDoux",
        role_bio:
          "NYU neuroscientist who mapped the fast thalamus-to-amygdala 'low road' vs. slower cortical threat appraisal.",
        book_or_paper: "The Emotional Brain / Anxious",
        chapter_or_year: "1996 / 2015",
      },
    ],
    "lesson-duchenne-smile": [
      {
        name: "Paul Ekman",
        role_bio:
          "Pioneered the Facial Action Coding System (FACS) and studied universal emotional expressions.",
        book_or_paper: "Emotions Revealed",
        chapter_or_year: "Ch. 9 · 2003",
      },
      {
        name: "Lisa Feldman Barrett",
        role_bio:
          "Affective neuroscientist championing the Theory of Constructed Emotion and context-dependent expression.",
        book_or_paper: "How Emotions Are Made",
        chapter_or_year: "Ch. 1–3 · 2017",
      },
    ],
    "lesson-microexpressions-leaks": [
      {
        name: "Paul Ekman",
        role_bio:
          "Identified brief 0.04–0.5s microexpressions as signs of concealed emotion, not standalone lie detectors.",
        book_or_paper: "Emotions Revealed",
        chapter_or_year: "Ch. 10 · 2003",
      },
      {
        name: "Hillel Aviezer",
        role_bio:
          "Demonstrated that even peak-intensity faces are misread without body and situational context.",
        book_or_paper: "Science",
        chapter_or_year: "2012",
      },
    ],
    "lesson-hierarchy-chronic-stress": [
      {
        name: "Robert M. Sapolsky",
        role_bio:
          "Stanford neurobiologist who spent 30+ years tracking stress hormones and social rank in wild olive baboons.",
        book_or_paper: "Behave / Why Zebras Don't Get Ulcers",
        chapter_or_year: "2005 / 2017",
      },
    ],
    "lesson-body-budgeting-interoception": [
      {
        name: "Lisa Feldman Barrett",
        role_bio:
          "Showed how the brain constructs emotions from allostatic body budgeting and past concepts.",
        book_or_paper: "How Emotions Are Made",
        chapter_or_year: "Ch. 4 · 2017",
      },
    ],
  };

  if (map[lesson.id]) return map[lesson.id]!;

  // Fallback derived cleanly from existing labEvidence citations
  return lesson.depthDrawers.labEvidence.studies.slice(0, 2).map((s) => ({
    name: s.citation.split(",")[0] ?? s.citation,
    role_bio: s.finding,
    book_or_paper: s.citation,
    chapter_or_year: String(s.year),
  }));
}

export function getLessonExpertDebate(lesson: Lesson): ExpertDebate | null {
  if (lesson.expert_debate) return lesson.expert_debate;

  const debates: Record<string, ExpertDebate> = {
    "lesson-duchenne-smile": {
      topic: "Are facial expressions biologically hardwired or constructed by context?",
      side_a: {
        theorist: "Paul Ekman (Basic Emotion Theory)",
        stance:
          "Core expressions like Duchenne joy, anger, and disgust rely on evolutionarily conserved facial motor programs.",
      },
      side_b: {
        theorist: "Lisa Feldman Barrett (Constructed Emotion)",
        stance:
          "People express and read faces differently across cultures and situations—smiles are flexible tools, not fixed fingerprints.",
      },
      synthesis:
        "Eye-muscle crinkles raise the odds of genuine delight, but context and culture always have the final vote.",
    },
    "lesson-heart-races-before-speak": {
      topic: "Is an amygdala spike 'fear'—or just a non-conscious threat reflex?",
      side_a: {
        theorist: "Traditional Limbic Model",
        stance:
          "The amygdala acts as the brain's 'fear center,' generating both the racing heart and the anxious feeling.",
      },
      side_b: {
        theorist: "Joseph LeDoux (Two-System Framework)",
        stance:
          "The amygdala runs a non-conscious *defensive survival circuit*; conscious 'fear' is assembled later in cortical working memory.",
      },
      synthesis:
        "Your heart races from subcortical threat defense, while conscious fear is your cortex's story about that surge.",
    },
    "lesson-decision-fatigue": {
      topic: "Does self-control run out like fuel, or shift like motivation?",
      side_a: {
        theorist: "Classic Ego Depletion (Baumeister)",
        stance:
          "Exerting willpower drains a finite energy/glucose-like resource.",
      },
      side_b: {
        theorist: "Replication & Neuro-Metabolic View (Hagger / Wiehler)",
        stance:
          "Short willpower tasks failed replication, while 6+ hours of intense work builds up lateral PFC glutamate and shifts effort valuation.",
      },
      synthesis:
        "Willpower isn't a tiny fuel tank, yet prolonged cognitive load genuinely makes prefrontal braking feel costlier.",
    },
    "lesson-social-rejection-pain": {
      topic: "Does social rejection use the exact same neural code as physical pain?",
      side_a: {
        theorist: "Social Pain Overlap (Eisenberger & Lieberman)",
        stance:
          "Exclusion activates the dACC and anterior insula—the affective core of physical pain.",
      },
      side_b: {
        theorist: "Multivariate Pattern View (Woo et al., 2014)",
        stance:
          "While gross regions overlap, fine-grained voxel patterns for physical pain and social rejection remain distinct.",
      },
      synthesis:
        "Both feel viscerally distressing via shared salience hubs, even though the brain encodes bodily injury and social loss separately.",
    },
  };

  return debates[lesson.id] ?? null;
}

import type { BodyCascade } from "@/types/psychology";

export const EXTRA_BODY_CASCADES: BodyCascade[] = [
  {
    id: "cascade-embarrassment",
    emotionSlug: "acute-embarrassment",
    title: "Acute Embarrassment & Blushing",
    summary:
      "Why a social slip-up triggers an involuntary facial flush, heat wave, and gaze aversion in under a second.",
    defaultMode: "sympathetic",
    timelineSteps: [
      {
        timeLabel: "T + 0.05s",
        timeSeconds: 0.05,
        mode: "sympathetic",
        headline: "Social Norm Violation Detected",
        summary:
          "Medial prefrontal cortex and anterior insula register that others witnessed an unintended social slip.",
        activeOrgans: [
          {
            organId: "pfc",
            organName: "mPFC & Insula",
            neurotransmitter: "GLUTAMATE / NOREPINEPHRINE",
            physiologicalEffect:
              "Rapidly models how observers are evaluating the slip-up.",
            evolutionaryReason:
              "Signals social awareness to the group before conflict escalates.",
            intensity: 0.9,
          },
        ],
      },
      {
        timeLabel: "T + 0.5s",
        timeSeconds: 0.5,
        mode: "sympathetic",
        headline: "Beta-Adrenergic Facial Vasodilation",
        summary:
          "Sympathetic nerves selectively dilate blood vessels in the cheeks, neck, and ears—unique to humans.",
        activeOrgans: [
          {
            organId: "sweat_glands",
            organName: "Facial Vasculature & Sweat",
            neurotransmitter: "EPINEPHRINE (BETA-ADRENERGIC)",
            physiologicalEffect:
              "Cheek capillaries flood with warm blood; forehead dampens.",
            evolutionaryReason:
              "An unfakeable 'appeasement signal' showing you care about group norms.",
            intensity: 1.0,
          },
          {
            organId: "heart",
            organName: "Heart",
            neurotransmitter: "NOREPINEPHRINE",
            physiologicalEffect:
              "Sharp pulse spike accompanied by chest warmth.",
            evolutionaryReason:
              "Mobilizes rapid social repair or exit.",
            intensity: 0.85,
          },
        ],
      },
      {
        timeLabel: "T + 2.0s",
        timeSeconds: 2.0,
        mode: "sympathetic",
        headline: "Gaze Aversion & Working Memory Freeze",
        summary:
          "Submissive posture cues (looking down, nervous smile) fire automatically while verbal fluency dips.",
        activeOrgans: [
          {
            organId: "amygdala",
            organName: "Amygdala",
            neurotransmitter: "NOREPINEPHRINE",
            physiologicalEffect:
              "Amplifies self-monitoring (Spotlight Effect).",
            evolutionaryReason:
              "De-escalates potential social hostility.",
            intensity: 0.8,
          },
        ],
      },
      {
        timeLabel: "T + 15m",
        timeSeconds: 900,
        mode: "parasympathetic",
        headline: "Perspective Correction & Flush Fade",
        summary:
          "Vagal tone returns as you realize observers moved on within seconds.",
        activeOrgans: [
          {
            organId: "vagus",
            organName: "Vagus Nerve",
            neurotransmitter: "ACETYLCHOLINE",
            physiologicalEffect:
              "Restores baseline facial blood flow and heart rate.",
            evolutionaryReason:
              "Ends appeasement signaling once group acceptance is intact.",
            intensity: 0.85,
          },
        ],
      },
    ],
  },
  {
    id: "cascade-anger",
    emotionSlug: "anger",
    title: "Anger & Approach Mobilization",
    summary:
      "Unlike fear (which prepares withdrawal), anger is an approach-oriented sympathetic surge driven by perceived unfairness or obstruction.",
    defaultMode: "sympathetic",
    timelineSteps: [
      {
        timeLabel: "T + 0.05s",
        timeSeconds: 0.05,
        mode: "sympathetic",
        headline: "Goal Obstruction & Fairness Alarm",
        summary:
          "Amygdala and left prefrontal approach circuits fire when a boundary or goal is blocked.",
        activeOrgans: [
          {
            organId: "amygdala",
            organName: "Amygdala",
            neurotransmitter: "NOREPINEPHRINE / TESTOSTERONE",
            physiologicalEffect:
              "Primes rapid assertive or defensive mobilization.",
            evolutionaryReason:
              "Deterring exploitation protects resources and status.",
            intensity: 0.95,
          },
        ],
      },
      {
        timeLabel: "T + 0.5s",
        timeSeconds: 0.5,
        mode: "sympathetic",
        headline: "Cardiac & Muscular Surge",
        summary:
          "Blood pressure rises sharply; jaw, fists, and upper-body muscles tense for forward action.",
        activeOrgans: [
          {
            organId: "heart",
            organName: "Heart",
            neurotransmitter: "EPINEPHRINE / NOREPINEPHRINE",
            physiologicalEffect:
              "Strong systolic blood pressure rise and rapid pulse.",
            evolutionaryReason:
              "Supports high-intensity confrontation.",
            intensity: 0.95,
          },
          {
            organId: "muscles",
            organName: "Jaw & Upper Muscles",
            neurotransmitter: "EPINEPHRINE",
            physiologicalEffect:
              "Jaw clenching and shoulder/forearm bracing.",
            evolutionaryReason:
              "Prepares physical leverage and signals resolve.",
            intensity: 0.9,
          },
        ],
      },
      {
        timeLabel: "T + 2.0s",
        timeSeconds: 2.0,
        mode: "sympathetic",
        headline: "Tunnel Vision & Reduced Empathy",
        summary:
          "High sympathetic arousal narrows cognitive perspective, making nuanced perspective-taking harder.",
        activeOrgans: [
          {
            organId: "pfc",
            organName: "Prefrontal Cortex",
            neurotransmitter: "HIGH CATECHOLAMINES",
            physiologicalEffect:
              "Biases attention toward blame and immediate action.",
            evolutionaryReason:
              "Hesitation is costly during physical defense.",
            intensity: 0.5,
          },
          {
            organId: "lungs",
            organName: "Lungs",
            neurotransmitter: "EPINEPHRINE",
            physiologicalEffect:
              "Deep, forceful breathing supporting louder vocalization.",
            evolutionaryReason:
              "Projects vocal threat to deter escalation.",
            intensity: 0.85,
          },
        ],
      },
      {
        timeLabel: "T + 15m",
        timeSeconds: 900,
        mode: "parasympathetic",
        headline: "Catecholamine Clearance & Reappraisal",
        summary:
          "Once the trigger passes and breathing slows, executive nuance and perspective-taking return.",
        activeOrgans: [
          {
            organId: "vagus",
            organName: "Vagus Nerve",
            neurotransmitter: "ACETYLCHOLINE",
            physiologicalEffect:
              "Lowers blood pressure and releases jaw/shoulder tension.",
            evolutionaryReason:
              "Prevents prolonged cardiovascular strain.",
            intensity: 0.9,
          },
          {
            organId: "pfc",
            organName: "Prefrontal Cortex",
            neurotransmitter: "GABA / SEROTONIN",
            physiologicalEffect:
              "Restores impulse control and long-term social reasoning.",
            evolutionaryReason:
              "Preserves cooperative relationships.",
            intensity: 0.9,
          },
        ],
      },
    ],
  },
];

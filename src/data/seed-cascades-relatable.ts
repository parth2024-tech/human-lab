import type { BodyCascade, BodyCascadeStep } from "@/types/psychology";

export const SAME_EVENT_COMPARISON: {
  triggerEvent: string;
  anxious_sensitized: BodyCascadeStep[];
  calm_regulated: BodyCascadeStep[];
} = {
  triggerEvent: "An unanswered message 45 minutes after sending a vulnerable text",
  anxious_sensitized: [
    {
      timeLabel: "T + 0.05s",
      timeSeconds: 0.05,
      mode: "sympathetic",
      headline: "Hyper-Vigilant Threat Tag",
      summary: "Amygdala tags 'Read 45m ago' as social abandonment.",
      activeOrgans: [
        {
          organId: "amygdala",
          organName: "Amygdala",
          neurotransmitter: "NOREPINEPHRINE",
          physiologicalEffect: "Immediate threat spike.",
          evolutionaryReason: "Detects potential bond rupture.",
          intensity: 0.95,
        },
      ],
    },
    {
      timeLabel: "T + 0.5s",
      timeSeconds: 0.5,
      mode: "sympathetic",
      headline: "Chest Tightness & Gut Drop",
      summary: "Vagal brake withdraws; stomach knots.",
      activeOrgans: [
        {
          organId: "heart",
          organName: "Heart",
          neurotransmitter: "EPINEPHRINE",
          physiologicalEffect: "Pulse climbs +20 bpm.",
          evolutionaryReason: "Mobilizes protest/pursuit.",
          intensity: 0.9,
        },
      ],
    },
    {
      timeLabel: "T + 2.0s",
      timeSeconds: 2.0,
      mode: "sympathetic",
      headline: "Rumination & Urge to Double-Text",
      summary: "DMN replays every word of the text.",
      activeOrgans: [
        {
          organId: "pfc",
          organName: "Prefrontal / DMN",
          neurotransmitter: "CORTISOL",
          physiologicalEffect: "Tunnel vision on 'Did I say something wrong?'",
          evolutionaryReason: "Attempts to predict social threat.",
          intensity: 0.85,
        },
      ],
    },
    {
      timeLabel: "T + 15m",
      timeSeconds: 900,
      mode: "sympathetic",
      headline: "Sustained Cortisol Loop",
      summary: "Repeated phone-checking keeps HPA axis elevated.",
      activeOrgans: [
        {
          organId: "hypothalamus",
          organName: "Hypothalamus",
          neurotransmitter: "CORTISOL",
          physiologicalEffect: "Remains on alert until reply arrives.",
          evolutionaryReason: "Hyperactivating attachment strategy.",
          intensity: 0.8,
        },
      ],
    },
  ],
  calm_regulated: [
    {
      timeLabel: "T + 0.05s",
      timeSeconds: 0.05,
      mode: "parasympathetic",
      headline: "Neutral Uncertainty Appraisal",
      summary: "Salience network notes 'no reply yet' without threat alarm.",
      activeOrgans: [
        {
          organId: "pfc",
          organName: "Prefrontal Cortex",
          neurotransmitter: "GABA / GLUTAMATE",
          physiologicalEffect: "Generates benign explanations ('probably busy').",
          evolutionaryReason: "Conserves energy on ambiguous cues.",
          intensity: 0.4,
        },
      ],
    },
    {
      timeLabel: "T + 0.5s",
      timeSeconds: 0.5,
      mode: "parasympathetic",
      headline: "Steady Vagal Tone",
      summary: "Vagus nerve keeps heart rate and breathing unchanged.",
      activeOrgans: [
        {
          organId: "vagus",
          organName: "Vagus Nerve",
          neurotransmitter: "ACETYLCHOLINE",
          physiologicalEffect: "Maintains calm HRV.",
          evolutionaryReason: "Safe baseline homeostasis.",
          intensity: 0.75,
        },
      ],
    },
    {
      timeLabel: "T + 2.0s",
      timeSeconds: 2.0,
      mode: "parasympathetic",
      headline: "Attention Shifts Back to Task",
      summary: "Phone goes face-down; working memory returns to present life.",
      activeOrgans: [
        {
          organId: "heart",
          organName: "Heart",
          neurotransmitter: "ACETYLCHOLINE",
          physiologicalEffect: "Steady resting tempo.",
          evolutionaryReason: "No wasted sympathetic burn.",
          intensity: 0.35,
        },
      ],
    },
    {
      timeLabel: "T + 15m",
      timeSeconds: 900,
      mode: "parasympathetic",
      headline: "Grounded Baseline",
      summary: "No cortisol spike; warm openness when they eventually reply.",
      activeOrgans: [
        {
          organId: "gut",
          organName: "Gut",
          neurotransmitter: "SEROTONIN / ACETYLCHOLINE",
          physiologicalEffect: "Normal digestion and calm affect.",
          evolutionaryReason: "Earned security.",
          intensity: 0.5,
        },
      ],
    },
  ],
};

function makeCascade(
  id: string,
  slug: string,
  title: string,
  summary: string,
  mode: "sympathetic" | "parasympathetic",
  organId: BodyCascadeStep["activeOrgans"][0]["organId"],
  organName: string,
  nt: string,
  effect: string,
  reason: string
): BodyCascade {
  return {
    id,
    emotionSlug: slug,
    title,
    summary,
    defaultMode: mode,
    timelineSteps: [
      {
        timeLabel: "T + 0.05s",
        timeSeconds: 0.05,
        mode,
        headline: `${title}: Initial Appraisal`,
        summary,
        activeOrgans: [
          {
            organId,
            organName,
            neurotransmitter: nt,
            physiologicalEffect: effect,
            evolutionaryReason: reason,
            intensity: 0.9,
          },
        ],
      },
      {
        timeLabel: "T + 0.5s",
        timeSeconds: 0.5,
        mode,
        headline: "Autonomic Shift",
        summary: `Body adjusts cardiac and visceral tone for ${title.toLowerCase()}.`,
        activeOrgans: [
          {
            organId: mode === "sympathetic" ? "heart" : "vagus",
            organName: mode === "sympathetic" ? "Heart" : "Vagus Nerve",
            neurotransmitter: nt,
            physiologicalEffect: effect,
            evolutionaryReason: reason,
            intensity: 0.85,
          },
        ],
      },
      {
        timeLabel: "T + 2.0s",
        timeSeconds: 2.0,
        mode,
        headline: "Whole-Body Expression",
        summary: `Posture, gut, and attention align with ${title.toLowerCase()}.`,
        activeOrgans: [
          {
            organId: "gut",
            organName: "Gut & Visceral Tone",
            neurotransmitter: nt,
            physiologicalEffect: effect,
            evolutionaryReason: reason,
            intensity: 0.75,
          },
        ],
      },
      {
        timeLabel: "T + 15m",
        timeSeconds: 900,
        mode: "parasympathetic",
        headline: "Prefrontal Contextualization",
        summary: "Vagal tone and perspective-taking restore equilibrium.",
        activeOrgans: [
          {
            organId: "pfc",
            organName: "Prefrontal Cortex",
            neurotransmitter: "GABA / ACETYLCHOLINE",
            physiologicalEffect: "Integrates the feeling into constructive insight.",
            evolutionaryReason: "Prevents prolonged autonomic wear.",
            intensity: 0.8,
          },
        ],
      },
    ],
  };
}

export const RELATABLE_BODY_CASCADES: BodyCascade[] = [
  makeCascade(
    "cascade-shame",
    "shame",
    "Shame",
    "Full-body urge to shrink or disappear when self-worth feels exposed.",
    "sympathetic",
    "amygdala",
    "Amygdala & Insula",
    "CORTISOL / NOREPINEPHRINE",
    "Chest heat, slumped shoulders, gaze aversion, and high cortisol.",
    "Appeasement display signaling submission to prevent group expulsion."
  ),
  makeCascade(
    "cascade-guilt",
    "guilt",
    "Guilt",
    "Action-focused remorse ('I did something wrong') motivating repair.",
    "sympathetic",
    "pfc",
    "mPFC & Anterior Insula",
    "NOREPINEPHRINE / OXYTOCIN",
    "Mild chest ache paired with pro-social urge to apologize or fix.",
    "Protects cooperative bonds after harming someone you care about."
  ),
  makeCascade(
    "cascade-jealousy",
    "jealousy",
    "Jealousy",
    "Hyper-alertness when a valued bond or status feels threatened by a rival.",
    "sympathetic",
    "amygdala",
    "Amygdala & Striatum",
    "NOREPINEPHRINE / CORTISOL",
    "Elevated pulse, hyper-scanning social cues, and chest tightness.",
    "Mate-guarding and coalition-protection alarm."
  ),
  makeCascade(
    "cascade-awe",
    "awe",
    "Awe",
    "Shrinking of the ego when encountering vastness—calming inflammation and DMN chatter.",
    "parasympathetic",
    "vagus",
    "Vagus Nerve & Quieted DMN",
    "ACETYLCHOLINE / LOWERED IL-6",
    "Slow deep breath, goosebumps, and reduced self-focused rumination.",
    "Binds individuals into larger cooperative groups and lowers threat vigilance."
  ),
  makeCascade(
    "cascade-boredom",
    "boredom",
    "Boredom",
    "Restless dopamine-prediction deficit nudging you to seek novelty.",
    "sympathetic",
    "pfc",
    "Striatum & DMN",
    "LOW PHASIC DOPAMINE",
    "Fidgeting, mind-wandering, and urge to switch tasks.",
    "Prevents getting stuck in zero-reward environments."
  ),
  makeCascade(
    "cascade-nostalgia",
    "nostalgia",
    "Nostalgia",
    "Bittersweet warmth combining hippocampal memory with social-bond comfort.",
    "parasympathetic",
    "vagus",
    "Hippocampus & Reward Hub",
    "DOPAMINE / OXYTOCIN",
    "Warm chest sensation that buffers loneliness.",
    "Restores a sense of continuity and belonging during transitions."
  ),
  makeCascade(
    "cascade-loneliness",
    "loneliness",
    "Loneliness",
    "Social hunger signal—making the brain hyper-sensitive to both connection and rejection.",
    "sympathetic",
    "amygdala",
    "dACC & Hyper-Vigilant Amygdala",
    "CORTISOL / NOREPINEPHRINE",
    "Chronic low-grade threat vigilance and fragmented sleep.",
    "Biological signal (like thirst) motivating reconnection with the group."
  ),
  makeCascade(
    "cascade-sunday-dread",
    "sunday-monday-dread",
    "Sunday / Monday Dread",
    "Anticipatory HPA simulation of an upcoming low-control work/school week.",
    "sympathetic",
    "hypothalamus",
    "DMN & HPA Axis",
    "CORTISOL / NOREPINEPHRINE",
    "Heavy stomach, tight jaw, and mental rehearsal of Monday's tasks.",
    "Prospective threat simulation trying to prepare for unpredictable demands."
  ),
];

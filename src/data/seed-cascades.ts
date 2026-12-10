import type { BodyCascade } from "@/types/psychology";

export const SEED_BODY_CASCADES: BodyCascade[] = [
  {
    id: "cascade-fear",
    emotionSlug: "fear",
    title: "Fear & Acute Threat",
    summary:
      "How a sudden threat bypasses slow conscious thought to mobilize muscles, spike heart rate, and shut down digestion in under two seconds.",
    defaultMode: "sympathetic",
    timelineSteps: [
      {
        timeLabel: "T + 0.05s",
        timeSeconds: 0.05,
        mode: "sympathetic",
        headline: "The Thalamus–Amygdala Low Road",
        summary:
          "Sensory input hits the thalamus and jumps directly to the amygdala before your visual cortex finishes rendering the object.",
        activeOrgans: [
          {
            organId: "amygdala",
            organName: "Amygdala",
            neurotransmitter: "GLUTAMATE / NOREPINEPHRINE",
            physiologicalEffect:
              "Fires rapid threat-detection burst before conscious recognition.",
            evolutionaryReason:
              "Shaving 200ms off reaction time against a predator outweighs occasional false alarms.",
            intensity: 1.0,
          },
          {
            organId: "pfc",
            organName: "Prefrontal Cortex",
            neurotransmitter: "DOPAMINE (GATED)",
            physiologicalEffect:
              "Temporarily bypassed by fast subcortical circuits.",
            evolutionaryReason:
              "Deliberative analysis is too slow during immediate physical danger.",
            intensity: 0.3,
          },
        ],
      },
      {
        timeLabel: "T + 0.5s",
        timeSeconds: 0.5,
        mode: "sympathetic",
        headline: "Hypothalamic & Sympathetic Ignition",
        summary:
          "The hypothalamus signals the brainstem and adrenal medulla, lifting the vagal brake and flooding the bloodstream with catecholamines.",
        activeOrgans: [
          {
            organId: "hypothalamus",
            organName: "Hypothalamus",
            neurotransmitter: "CRH / NOREPINEPHRINE",
            physiologicalEffect:
              "Triggers both fast sympathetic nerves and the slower HPA hormone axis.",
            evolutionaryReason:
              "Synchronizes whole-body energy mobilization from a single command hub.",
            intensity: 0.95,
          },
          {
            organId: "vagus",
            organName: "Vagus Nerve",
            neurotransmitter: "ACETYLCHOLINE (WITHDRAWN)",
            physiologicalEffect:
              "Parasympathetic brake withdraws from the heart's pacemaker.",
            evolutionaryReason:
              "Allows heart rate to climb instantly without waiting for hormones.",
            intensity: 0.4,
          },
        ],
      },
      {
        timeLabel: "T + 2.0s",
        timeSeconds: 2.0,
        mode: "sympathetic",
        headline: "Cardiovascular, Gut & Muscle Shift",
        summary:
          "Blood shunts away from skin and digestion toward quads, shoulders, and lungs. Palms sweat for grip; airways dilate.",
        activeOrgans: [
          {
            organId: "heart",
            organName: "Heart",
            neurotransmitter: "EPINEPHRINE",
            physiologicalEffect:
              "Beats faster and harder (+30–50 bpm), raising cardiac output.",
            evolutionaryReason:
              "Delivers oxygen and glucose to skeletal muscles for fight or flight.",
            intensity: 1.0,
          },
          {
            organId: "lungs",
            organName: "Lungs",
            neurotransmitter: "EPINEPHRINE (BETA-2)",
            physiologicalEffect:
              "Bronchioles dilate; breathing turns rapid and upper-chest.",
            evolutionaryReason:
              "Maximizes oxygen intake for high-output muscle bursts.",
            intensity: 0.85,
          },
          {
            organId: "gut",
            organName: "Gut & Stomach",
            neurotransmitter: "NOREPINEPHRINE",
            physiologicalEffect:
              "Peristalsis pauses, producing the 'dropped stomach' sensation.",
            evolutionaryReason:
              "Digestion is metabolically expensive and irrelevant during danger.",
            intensity: 0.8,
          },
          {
            organId: "muscles",
            organName: "Skeletal Muscles",
            neurotransmitter: "EPINEPHRINE / GLUCOSE",
            physiologicalEffect:
              "Vasodilation in large muscles; fine motor tremor may appear.",
            evolutionaryReason:
              "Primes explosive sprinting or defense.",
            intensity: 0.9,
          },
          {
            organId: "sweat_glands",
            organName: "Sweat Glands",
            neurotransmitter: "ACETYLCHOLINE (SYMPATHETIC)",
            physiologicalEffect:
              "Eccrine glands on palms and forehead activate.",
            evolutionaryReason:
              "Cools the body in advance and improves hand/foot traction.",
            intensity: 0.75,
          },
        ],
      },
      {
        timeLabel: "T + 15m",
        timeSeconds: 900,
        mode: "parasympathetic",
        headline: "Prefrontal Brake & Vagal Recovery",
        summary:
          "Once threat clears, the ventromedial PFC inhibits the amygdala and the vagus nerve restores heart rate variability and gut motility.",
        activeOrgans: [
          {
            organId: "pfc",
            organName: "Prefrontal Cortex",
            neurotransmitter: "GABA",
            physiologicalEffect:
              "Sends inhibitory signals to quiet amygdala firing.",
            evolutionaryReason:
              "Prevents chronic cortisol burnout once safety returns.",
            intensity: 0.9,
          },
          {
            organId: "vagus",
            organName: "Vagus Nerve",
            neurotransmitter: "ACETYLCHOLINE",
            physiologicalEffect:
              "Re-engages cardiac deceleration and digestive recovery.",
            evolutionaryReason:
              "Restores homeostasis, immune repair, and social engagement.",
            intensity: 0.95,
          },
          {
            organId: "heart",
            organName: "Heart",
            neurotransmitter: "ACETYLCHOLINE",
            physiologicalEffect:
              "Heart rate slows; beat-to-beat variability (HRV) rebounds.",
            evolutionaryReason:
              "Conserves cardiac energy during safety.",
            intensity: 0.45,
          },
        ],
      },
    ],
  },
  {
    id: "cascade-social-rejection",
    emotionSlug: "social-rejection",
    title: "Social Rejection",
    summary:
      "How exclusion activates the affective pain matrix (dACC & insula), drops chest warmth, and triggers ruminative scanning.",
    defaultMode: "sympathetic",
    timelineSteps: [
      {
        timeLabel: "T + 0.05s",
        timeSeconds: 0.05,
        mode: "sympathetic",
        headline: "Salience & Exclusion Detection",
        summary:
          "Social cues of exclusion register in the salience network and amygdala almost as fast as physical threats.",
        activeOrgans: [
          {
            organId: "amygdala",
            organName: "Amygdala & dACC",
            neurotransmitter: "GLUTAMATE",
            physiologicalEffect:
              "Flags unexpected social disconnection as high-priority distress.",
            evolutionaryReason:
              "Group exclusion historically threatened survival.",
            intensity: 0.9,
          },
        ],
      },
      {
        timeLabel: "T + 0.5s",
        timeSeconds: 0.5,
        mode: "sympathetic",
        headline: "Visceral Chest & Gut Drop",
        summary:
          "Anterior insula relays distress down vagal-autonomic pathways, creating a heavy ache in the chest and stomach.",
        activeOrgans: [
          {
            organId: "heart",
            organName: "Heart & Chest",
            neurotransmitter: "NOREPINEPHRINE",
            physiologicalEffect:
              "Brief cardiac deceleration followed by tight sympathetic tension.",
            evolutionaryReason:
              "Signals urgency to repair the social bond.",
            intensity: 0.85,
          },
          {
            organId: "gut",
            organName: "Gut",
            neurotransmitter: "CORTISOL / CRH",
            physiologicalEffect:
              "Motility shifts produce nausea or 'hollow stomach.'",
            evolutionaryReason:
              "Gut-brain axis mirrors emotional distress.",
            intensity: 0.8,
          },
        ],
      },
      {
        timeLabel: "T + 2.0s",
        timeSeconds: 2.0,
        mode: "sympathetic",
        headline: "Rumination & Threat Scanning",
        summary:
          "Prefrontal networks spin up to replay what went wrong, while cortisol begins rising.",
        activeOrgans: [
          {
            organId: "pfc",
            organName: "Prefrontal / DMN",
            neurotransmitter: "NOREPINEPHRINE",
            physiologicalEffect:
              "Hyper-focuses on social cues and replays recent interactions.",
            evolutionaryReason:
              "Attempts to diagnose why status dropped to prevent further loss.",
            intensity: 0.9,
          },
          {
            organId: "hypothalamus",
            organName: "Hypothalamus (HPA)",
            neurotransmitter: "CRH / CORTISOL",
            physiologicalEffect:
              "Sustains alertness and mild inflammatory signaling.",
            evolutionaryReason:
              "Prepares the body for social isolation.",
            intensity: 0.75,
          },
        ],
      },
      {
        timeLabel: "T + 15m",
        timeSeconds: 900,
        mode: "parasympathetic",
        headline: "rVLPFC Reappraisal & Co-Regulation",
        summary:
          "Contextualizing the event or connecting with a safe person restores opioid and vagal balance.",
        activeOrgans: [
          {
            organId: "pfc",
            organName: "Right VLPFC",
            neurotransmitter: "GABA / OPIOIDS",
            physiologicalEffect:
              "Down-regulates dACC pain signaling through cognitive reappraisal.",
            evolutionaryReason:
              "Allows flexible social recovery instead of permanent withdrawal.",
            intensity: 0.85,
          },
          {
            organId: "vagus",
            organName: "Vagus Nerve",
            neurotransmitter: "ACETYLCHOLINE / OXYTOCIN",
            physiologicalEffect:
              "Settles chest tightness and restores calm breathing.",
            evolutionaryReason:
              "Re-engages the social engagement system.",
            intensity: 0.85,
          },
        ],
      },
    ],
  },
  {
    id: "cascade-romantic-attraction",
    emotionSlug: "romantic-attraction",
    title: "Romantic Attraction",
    summary:
      "Why infatuation feels thrilling and slightly terrifying: a cocktail of dopamine, norepinephrine, and temporary cortisol.",
    defaultMode: "sympathetic",
    timelineSteps: [
      {
        timeLabel: "T + 0.05s",
        timeSeconds: 0.05,
        mode: "sympathetic",
        headline: "Salience Lock & Pupil Dilation",
        summary:
          "Attention narrows onto the person's face and voice; VTA dopamine and locus coeruleus norepinephrine fire together.",
        activeOrgans: [
          {
            organId: "amygdala",
            organName: "Salience & VTA",
            neurotransmitter: "DOPAMINE / NOREPINEPHRINE",
            physiologicalEffect:
              "Sharpens visual attention and dilates pupils.",
            evolutionaryReason:
              "Prioritizes high-value mate cues over background noise.",
            intensity: 0.95,
          },
        ],
      },
      {
        timeLabel: "T + 0.5s",
        timeSeconds: 0.5,
        mode: "sympathetic",
        headline: "Sympathetic 'Butterflies'",
        summary:
          "Adrenaline and norepinephrine speed the heart and redistribute blood from the stomach—literally creating 'butterflies.'",
        activeOrgans: [
          {
            organId: "heart",
            organName: "Heart",
            neurotransmitter: "NOREPINEPHRINE",
            physiologicalEffect:
              "Noticeable pulse acceleration and warmth in the chest.",
            evolutionaryReason:
              "Energizes approach behavior and expressive engagement.",
            intensity: 0.9,
          },
          {
            organId: "gut",
            organName: "Gut",
            neurotransmitter: "EPINEPHRINE",
            physiologicalEffect:
              "Reduced gut blood flow creates fluttering sensations.",
            evolutionaryReason:
              "Shared autonomic arousal pathway between excitement and nerves.",
            intensity: 0.75,
          },
        ],
      },
      {
        timeLabel: "T + 2.0s",
        timeSeconds: 2.0,
        mode: "sympathetic",
        headline: "Facial Flush & Working Memory Dip",
        summary:
          "Cutaneous vasodilation warms the cheeks while high arousal temporarily nudges verbal fluency.",
        activeOrgans: [
          {
            organId: "sweat_glands",
            organName: "Skin & Sweat Glands",
            neurotransmitter: "ACETYLCHOLINE / NO",
            physiologicalEffect:
              "Mild flushing and warm palms.",
            evolutionaryReason:
              "Visible autonomic honesty signals genuine interest.",
            intensity: 0.7,
          },
          {
            organId: "pfc",
            organName: "Prefrontal Cortex",
            neurotransmitter: "DOPAMINE (HIGH)",
            physiologicalEffect:
              "Heightened focus on the person, slightly reduced critical scrutiny.",
            evolutionaryReason:
              "Lowers hesitation to initiate bonding.",
            intensity: 0.8,
          },
        ],
      },
      {
        timeLabel: "T + 15m",
        timeSeconds: 900,
        mode: "parasympathetic",
        headline: "Oxytocin & Vagal Settling",
        summary:
          "Warm eye contact and mutual laughter shift arousal toward calm, bonded parasympathetic tone.",
        activeOrgans: [
          {
            organId: "vagus",
            organName: "Vagus Nerve",
            neurotransmitter: "OXYTOCIN / ACETYLCHOLINE",
            physiologicalEffect:
              "Softens voice prosody and relaxes facial tension.",
            evolutionaryReason:
              "Transitions excitement into pair-bond safety.",
            intensity: 0.9,
          },
          {
            organId: "heart",
            organName: "Heart",
            neurotransmitter: "ACETYLCHOLINE",
            physiologicalEffect:
              "Heart rate settles into a steady, warm rhythm.",
            evolutionaryReason:
              "Supports sustained closeness.",
            intensity: 0.5,
          },
        ],
      },
    ],
  },
  {
    id: "cascade-vagal-recovery",
    emotionSlug: "vagal-recovery",
    title: "Vagal Recovery & Physiological Sigh",
    summary:
      "How a double-inhale followed by a long exhale mechanically engages the vagus nerve to decelerate heart rate in real time.",
    defaultMode: "parasympathetic",
    timelineSteps: [
      {
        timeLabel: "T + 0.05s",
        timeSeconds: 0.05,
        mode: "parasympathetic",
        headline: "Alveoli Re-Inflation",
        summary:
          "A deep inhale followed by a short top-off inhale pops open collapsed air sacs in the lungs, maximizing CO2 offloading.",
        activeOrgans: [
          {
            organId: "lungs",
            organName: "Lungs",
            neurotransmitter: "STRETCH RECEPTORS",
            physiologicalEffect:
              "Pulmonary stretch receptors signal the brainstem.",
            evolutionaryReason:
              "Resets gas exchange efficiency after shallow stress breathing.",
            intensity: 0.95,
          },
        ],
      },
      {
        timeLabel: "T + 0.5s",
        timeSeconds: 0.5,
        mode: "parasympathetic",
        headline: "Diaphragm Descent & Baroreceptor Shift",
        summary:
          "On the long slow exhale, thoracic pressure changes and aortic baroreceptors signal the medulla to fire the vagus nerve.",
        activeOrgans: [
          {
            organId: "vagus",
            organName: "Vagus Nerve",
            neurotransmitter: "ACETYLCHOLINE",
            physiologicalEffect:
              "Fires parasympathetic signals down to the heart's SA node.",
            evolutionaryReason:
              "Respiratory sinus arrhythmia conserves energy during exhale.",
            intensity: 1.0,
          },
        ],
      },
      {
        timeLabel: "T + 2.0s",
        timeSeconds: 2.0,
        mode: "parasympathetic",
        headline: "Cardiac Deceleration & Muscle Release",
        summary:
          "Heart rate drops measurably within 2–3 breath cycles; shoulder and jaw tension ease.",
        activeOrgans: [
          {
            organId: "heart",
            organName: "Heart",
            neurotransmitter: "ACETYLCHOLINE",
            physiologicalEffect:
              "Slows beat-to-beat tempo and increases HRV.",
            evolutionaryReason:
              "Signals safety to the rest of the body.",
            intensity: 0.85,
          },
          {
            organId: "muscles",
            organName: "Skeletal Muscles",
            neurotransmitter: "GABA / LOWERED NOREPINEPHRINE",
            physiologicalEffect:
              "Resting muscle tone drops.",
            evolutionaryReason:
              "Stops unnecessary caloric burn.",
            intensity: 0.75,
          },
        ],
      },
      {
        timeLabel: "T + 15m",
        timeSeconds: 900,
        mode: "parasympathetic",
        headline: "Executive Clarity & Digestive Return",
        summary:
          "With sympathetic noise quieted, prefrontal working memory and gut motility return to baseline.",
        activeOrgans: [
          {
            organId: "pfc",
            organName: "Prefrontal Cortex",
            neurotransmitter: "BALANCED DOPAMINE / GABA",
            physiologicalEffect:
              "Restores cognitive flexibility and perspective-taking.",
            evolutionaryReason:
              "Enables long-term planning once immediate stress resolves.",
            intensity: 0.9,
          },
          {
            organId: "gut",
            organName: "Gut",
            neurotransmitter: "ACETYLCHOLINE / SEROTONIN",
            physiologicalEffect:
              "Normal digestive motility resumes.",
            evolutionaryReason:
              "Rebuilds energy reserves.",
            intensity: 0.8,
          },
        ],
      },
    ],
  },
];

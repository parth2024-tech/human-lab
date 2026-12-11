export interface GlossaryEntry {
  term: string;
  meaning: string;
}

const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: "Amygdala",
    meaning: "Your brain's fast smoke detector for physical danger or social threat.",
  },
  {
    term: "Prefrontal Cortex",
    meaning: "The calm 'CEO' behind your forehead that plans, pauses, and checks facts.",
  },
  {
    term: "PFC",
    meaning: "Short for Prefrontal Cortex—your brain's calm thinking and braking center.",
  },
  {
    term: "dACC",
    meaning: "An alarm hub in your brain that flags social pain, conflict, or mistakes.",
  },
  {
    term: "Anterior Insula",
    meaning: "The part of your brain that feels gut feelings, disgust, and chest tightness.",
  },
  {
    term: "Vagus Nerve",
    meaning: "The main 'calm-down' cable running from your brain to your heart, lungs, and gut.",
  },
  {
    term: "HPA Axis",
    meaning: "Your body's slower stress-hormone chain that releases cortisol during pressure.",
  },
  {
    term: "Cortisol",
    meaning: "The main stress hormone that keeps your energy high during ongoing pressure.",
  },
  {
    term: "Norepinephrine",
    meaning: "A brain chemical that spikes alertness, focus, and heart rate when stakes feel high.",
  },
  {
    term: "Epinephrine",
    meaning: "Adrenaline—the fast chemical that makes your heart pound and palms sweat.",
  },
  {
    term: "Dopamine",
    meaning: "The 'wanting and craving' chemical that pushes you to chase rewards or check your phone.",
  },
  {
    term: "Oxytocin",
    meaning: "A bonding hormone that warms trust with 'your people'—and can sharpen suspicion of outsiders.",
  },
  {
    term: "Acetylcholine",
    meaning: "A chemical messenger the vagus nerve uses to slow your heart rate back down.",
  },
  {
    term: "Serotonin",
    meaning: "A mood and gut-regulating chemical that helps keep emotional reactions steady.",
  },
  {
    term: "GABA",
    meaning: "Your brain's main 'brake pedal' chemical that quiets overactive nerves.",
  },
  {
    term: "Glutamate",
    meaning: "Your brain's main 'gas pedal' chemical that speeds up nerve firing.",
  },
  {
    term: "Salience Network",
    meaning: "The brain's spotlight that decides what deserves your immediate attention.",
  },
  {
    term: "Default Mode Network",
    meaning: "The 'daydream & replay' network that turns on when you're resting or lying awake at 2 AM.",
  },
  {
    term: "DMN",
    meaning: "Default Mode Network—your brain's idle 'storyteller and memory replayer.'",
  },
  {
    term: "Basal Ganglia",
    meaning: "Deep brain hubs that turn repeated actions into automatic habits.",
  },
  {
    term: "Striatum",
    meaning: "The habit-and-reward center inside the basal ganglia.",
  },
  {
    term: "Hippocampus",
    meaning: "Your brain's memory librarian that records events and context.",
  },
  {
    term: "Interoception",
    meaning: "Your brain's moment-to-moment sense of what's happening inside your body (heartbeat, hunger, tension).",
  },
  {
    term: "Allostasis",
    meaning: "Your brain predicting and managing your body's energy budget before you run low.",
  },
  {
    term: "Peristalsis",
    meaning: "The wave-like muscle squeezes that move food through your stomach and gut.",
  },
  {
    term: "Enteric Nervous System",
    meaning: "The 'second brain' of 100 million nerves lining your stomach and intestines.",
  },
  {
    term: "Orbicularis Oculi",
    meaning: "The ring of muscle around your eyes that crinkles during a real, joyful smile.",
  },
  {
    term: "Zygomatic Major",
    meaning: "The cheek muscle that pulls your mouth corners up when you smile.",
  },
  {
    term: "Levator Labii",
    meaning: "The muscle that wrinkles your nose and lifts your upper lip in disgust.",
  },
  {
    term: "Refractory Period",
    meaning: "The 5–20 minute window after an emotion fires when your brain filters out opposing facts.",
  },
  {
    term: "Myelination",
    meaning: "Wrapping nerve wires in insulation so signals travel faster (finishes in your mid-20s).",
  },
  {
    term: "BDNF",
    meaning: "A brain-growth protein (boosted by sleep and exercise) that helps neurons build new connections.",
  },
  {
    term: "Allostatic Load",
    meaning: "Long-term wear and tear on your body from running stress hormones too often.",
  },
  {
    term: "Tonic Immobility",
    meaning: "An automatic 'freeze' reflex where your body locks still under extreme threat.",
  },
  {
    term: "Glucocorticoids",
    meaning: "Stress hormones like cortisol that mobilize energy—but wear down tissue if chronically high.",
  },
];

export function extractGlossaryTerms(text: string): GlossaryEntry[] {
  const lower = text.toLowerCase();
  const matched: GlossaryEntry[] = [];
  const seen = new Set<string>();

  for (const entry of GLOSSARY_ENTRIES) {
    if (seen.has(entry.term)) continue;
    const escaped = entry.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`\\b${escaped}\\b`, "i");
    if (regex.test(lower)) {
      matched.push(entry);
      seen.add(entry.term);
    }
    if (matched.length >= 6) break;
  }

  return matched;
}

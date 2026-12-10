import type { Lesson } from "@/types/psychology";

export const POWER_FLAGSHIP_LESSONS: Lesson[] = [
  {
    id: "lesson-strategic-silence",
    pillarId: "pillar-behavior-habits",
    slug: "why-talking-less-makes-people-listen-more",
    title: "Why Talking Less Makes People Listen More (Strategic Silence)",
    curiosityHook:
      "Notice how the person who talks non-stop in a meeting gets tuned out, while the person who stays quiet and drops one calm sentence makes the whole room lean in?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-02-01T09:00:00.000Z",
    storyStage: {
      scene:
        "You're in a tense negotiation or group project. You've made your point clearly, and then—silence. The pause stretches for three seconds. Your urge is to jump in, over-explain, and soften your stance just to kill the awkwardness.",
      question:
        "What happens psychologically when you hold a calm, deliberate silence instead of over-explaining?",
      options: [
        {
          id: "opt-1",
          label: "People assume you have nothing to say.",
          isCorrect: false,
          feedback:
            "When paired with calm posture, silence signals high status and self-control—and forces the other person to fill the vacuum.",
        },
        {
          id: "opt-2",
          label: "Ambiguity raises the other person's social-salience alertness, making them reveal more information and take your few words more seriously.",
          isCorrect: true,
          feedback:
            "Exactly. Robert Greene's Law 4 ('Say Less Than Necessary') works because human brains hate unresolved social ambiguity—people project weight onto calm restraint and rush to fill the silence.",
        },
        {
          id: "opt-3",
          label: "It shuts down all communication permanently.",
          isCorrect: false,
          feedback:
            "In negotiations, a 3–5 second pause reliably prompts the other side to elaborate or concede.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "The Vacuum Effect & Impression Management",
        summary:
          "Over-explaining signals anxiety and gives people more surface area to poke holes in. Restraint creates an information gap: listeners lean in to decode what you're thinking, and your selective words carry higher perceived weight.",
        keyShift:
          "When you feel the itch to ramble out of nervousness, stop after your main point and count to three silently. Let the other person's brain do the work.",
      },
      biologicalTrigger: {
        title: "Uncertainty Salience & Norepinephrine",
        summary:
          "Unfilled conversational gaps trigger mild social-uncertainty arousal in the listener's salience network, pulling attention sharply onto your next move.",
        circuit: "Social Uncertainty → Listener Salience Network (Anterior Insula + dACC)",
        neurotransmitters: ["NOREPINEPHRINE", "DOPAMINE"],
        latency: "+1s–3s conversational pause",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Salience network heightening attention when social predictability drops",
          "Prefrontal self-regulation resisting the urge to nervous-babble",
        ],
        neurochemistry: [
          {
            name: "Norepinephrine",
            role: "Sharpens the listener's focus during unexpected conversational pauses.",
          },
        ],
        evolutionaryPurpose:
          "In primate hierarchies, dominant individuals rarely rush to justify themselves; anxious subordinates over-signal appeasement.",
      },
      everydayMirrors: {
        relationships:
          "Pausing calmly when someone tries to bait you into a reactive argument.",
        collegeOrWork:
          "Stating your salary expectation or project scope clearly, then stopping—without nervously adding 'but I'm flexible!'",
        socialSituations:
          "Listening 70% of the time at a networking event makes people remember you as the sharpest person in the room.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Grounded in Greene's *The 48 Laws of Power* (Law 4) and negotiation/impression-management research (Koudenburg et al., 2011; Curhan & Pentland, 2007).",
        studies: [
          {
            citation: "Curhan & Pentland, Journal of Applied Psychology (2007)",
            finding:
              "Thin-slice vocal & turn-taking dynamics in the first 5 minutes strongly predicted negotiation outcomes and perceived power.",
            year: 2007,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-sil-1",
        dilemma:
          "You just stated your boundary or price clearly, and the other person stares silently for 4 seconds. What should you do?",
        options: [
          {
            id: "a",
            text: "Hold the calm silence and wait for their response without backtracking.",
            isCorrect: true,
            explanation:
              "Correct. Resisting the urge to fill the silence preserves your leverage.",
          },
          {
            id: "b",
            text: "Immediately offer a discount or apologize to break the tension.",
            isCorrect: false,
            explanation:
              "Prematurely filling the vacuum signals low confidence.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-scarcity-absence-value",
    pillarId: "pillar-social-bonds",
    slug: "scarcity-and-absence-why-availability-changes-value",
    title: "Scarcity & Absence: Why Constant Availability Lowers Perceived Value",
    curiosityHook:
      "Why does someone who is always instantly available get taken for granted, while someone whose time is scarce commands instant respect?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-02-02T09:00:00.000Z",
    storyStage: {
      scene:
        "You're always the first to reply, always free at a moment's notice, and always saying yes. Instead of appreciating it, people start treating your time like tap water—until the week you're genuinely busy and unreachable, and suddenly everyone wants your attention.",
      question:
        "Why does constant, predictable availability dull other people's appreciation?",
      options: [
        {
          id: "opt-1",
          label: "Habituation & Scarcity: the brain stops firing dopamine for 100% predictable rewards, while scarcity signals high value.",
          isCorrect: true,
          feedback:
            "Exactly. Greene's Law 16 ('Use Absence to Increase Respect') aligns with Cialdini's Scarcity Principle and dopamine habituation: what is always there becomes invisible.",
        },
        {
          id: "opt-2",
          label: "People hate helpfulness.",
          isCorrect: false,
          feedback:
            "People love helpfulness—they just habituate to anything that feels effortless and unlimited.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Hedonic Habituation & The Scarcity Heuristic",
        summary:
          "Human brains are built to notice *change*, not constants. When your presence and attention are unlimited, people's reward circuits habituate. Strategic absence—having your own priorities, boundaries, and schedule—restores contrast and signals self-respect.",
        keyShift:
          "Don't play fake 'hard-to-get' games—actually *be* busy building your own life and priorities. Real boundaries create natural scarcity.",
      },
      biologicalTrigger: {
        title: "Dopamine Habituation vs. Contrast Salience",
        summary:
          "Predictable, constant stimuli produce flat VTA dopamine firing. Introducing contrast and bounded availability re-engages salience and value appraisal.",
        circuit: "VTA / Striatum (Habituation) ↔ Orbitofrontal Value Appraisal",
        neurotransmitters: ["DOPAMINE"],
        latency: "Days–Weeks social calibration",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Orbitofrontal cortex computing relative value based on scarcity",
          "Ventral striatum habituating to 100% predictable social rewards",
        ],
        neurochemistry: [
          {
            name: "Dopamine",
            role: "Drops when a reward is guaranteed and ever-present; rebounds with contrast.",
          },
        ],
        evolutionaryPurpose:
          "Scarcity heuristics helped foragers prioritize rare, high-value resources.",
      },
      everydayMirrors: {
        relationships:
          "Keeping your own hobbies and friends instead of orbiting one person 24/7 keeps attraction and respect alive.",
        collegeOrWork:
          "Saying 'I can't make this meeting—send me the notes' signals your focus is valuable.",
        socialSituations:
          "Leaving a great party while energy is still high leaves people wanting more.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Combines Greene's Law 16 with Cialdini's Scarcity Principle (2006) and Worchel's cookie-jar scarcity experiments.",
        studies: [
          {
            citation: "Worchel, Lee & Adewole, JPSP (1975)",
            finding:
              "Identical cookies were rated significantly more valuable when scarce (2 in a jar) than when abundant (10 in a jar).",
            year: 1975,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-sca-1",
        dilemma:
          "You want people at work or in your social circle to respect your time more. What actually works?",
        options: [
          {
            id: "a",
            text: "Protect deep-work blocks and personal commitments so your availability has natural boundaries.",
            isCorrect: true,
            explanation:
              "Correct. Authentic boundaries create healthy scarcity without manipulative games.",
          },
          {
            id: "b",
            text: "Say yes to every last-minute request immediately.",
            isCorrect: false,
            explanation:
              "Unlimited availability trains others to undervalue your time.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-never-outshine-status-threat",
    pillarId: "pillar-behavior-habits",
    slug: "status-threat-and-ego-defense-in-hierarchies",
    title: "Status Threat & Ego Defense: Why Making Others Look Small Backfires",
    curiosityHook:
      "You corrected your boss or professor in front of everyone to show how smart you are—so why did they suddenly turn cold toward you?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-02-03T09:00:00.000Z",
    storyStage: {
      scene:
        "In a group meeting, a senior leader makes a minor factual slip. You jump in, point out the mistake crisply, and lay out the right answer. You expected them to admire your brilliance—instead, they go quiet, and your next proposal gets mysteriously sidelined.",
      question:
        "Why does publicly outshining someone higher in a hierarchy often trigger hostility instead of gratitude?",
      options: [
        {
          id: "opt-1",
          label: "Status Threat: public correction triggers an amygdala/ego-defense alarm in the leader, turning you into a threat rather than an ally.",
          isCorrect: true,
          feedback:
            "Exactly. Greene's Law 1 ('Never Outshine the Master') maps directly to Tesser's Self-Evaluation Maintenance and social-status threat: people protect rank fiercely.",
        },
        {
          id: "opt-2",
          label: "Leaders always love being corrected in front of peers.",
          isCorrect: false,
          feedback:
            "Public embarrassment activates threat circuits; private, tactful feedback preserves their status and wins their trust.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Self-Evaluation Maintenance & Status Protection",
        summary:
          "People don't evaluate your competence in a vacuum—they evaluate how your competence makes *them* look. Publicly showing up a boss or mentor triggers status-loss anxiety. Sharing credit or offering corrections privately lets them feel secure—and makes them champion you.",
        keyShift:
          "Be brilliant, but never use your brilliance to humiliate someone above you in public. Praise in public, correct in private.",
      },
      biologicalTrigger: {
        title: "Amygdala Status-Threat & Cortisol",
        summary:
          "Public status humiliation activates the salience network and HPA axis, biasing the leader's memory against you.",
        circuit: "Social-Status Threat → Amygdala / dACC → Defensive Retaliation",
        neurotransmitters: ["CORTISOL", "NOREPINEPHRINE"],
        latency: "+200ms status-threat appraisal",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "dACC & anterior insula firing during public status loss",
          "Self-evaluation maintenance shifting from pride to envy/threat",
        ],
        neurochemistry: [
          {
            name: "Cortisol & Norepinephrine",
            role: "Drive defensive hostility when rank feels challenged.",
          },
        ],
        evolutionaryPurpose:
          "In primate hierarchies, public challenges to a dominant individual's competence are treated as coalition threats.",
      },
      everydayMirrors: {
        relationships:
          "Correcting your partner's story in front of friends over a trivial detail creates unnecessary friction.",
        collegeOrWork:
          "Messaging a manager privately after a meeting ('Hey, quick thought on that number') instead of calling them out on stage.",
        socialSituations:
          "Letting others have the spotlight on their area of pride.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Connects Greene's Law 1 with Tesser's (1988) Self-Evaluation Maintenance model and status-threat psychology.",
        studies: [
          {
            citation: "Tesser, Advances in Experimental Social Psychology (1988)",
            finding:
              "Showed people experience threat when outperformed by close or relevant others in domains central to their identity.",
            year: 1988,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-out-1",
        dilemma:
          "Your manager shares an outdated metric during a client call. What is the smartest move?",
        options: [
          {
            id: "a",
            text: "Support the main point now and send the updated metric privately right after (or frame it as 'building on what you said').",
            isCorrect: true,
            explanation:
              "Correct. You fix the accuracy without triggering public status threat.",
          },
          {
            id: "b",
            text: "Interrupt them in front of the client to prove you know the numbers better.",
            isCorrect: false,
            explanation:
              "Publicly embarrassing a leader almost always backfires.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-emotional-composure-leverage",
    pillarId: "pillar-emotional-brain",
    slug: "emotional-composure-why-staying-calm-controls-the-room",
    title: "Emotional Composure: Why Staying Calm Controls the Room",
    curiosityHook:
      "When someone tries to provoke you with an insult or cheap shot, why does losing your temper hand them the steering wheel—while staying calm flips the pressure back on them?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-02-04T09:00:00.000Z",
    storyStage: {
      scene:
        "Someone drops a sarcastic jab in front of a group, clearly hoping you'll snap and look defensive. Instead of firing back, you take one slow breath, look at them calmly, and ask a neutral question.",
      question:
        "Why does emotional composure immediately shift social leverage in your favor?",
      options: [
        {
          id: "opt-1",
          label: "Reactive anger hijacks your prefrontal cortex (Refractory Period), whereas calm composure keeps your executive clarity intact and exposes the provocateur.",
          isCorrect: true,
          feedback:
            "Exactly. Greene's Law 39 ('Stir Up Waters to Catch Fish') warns that whoever loses their temper loses strategic control. Staying calm keeps your PFC online.",
        },
        {
          id: "opt-2",
          label: "Yelling louder always wins respect.",
          isCorrect: false,
          feedback:
            "Visibly losing control signals that someone else can push your buttons at will.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Self-Regulation as Social Leverage",
        summary:
          "Provocation works by pulling you into an Emotional Refractory Period where you say things you regret. Refusing to take the bait keeps your prefrontal cortex online and leaves the provocateur's hostility hanging awkwardly in the air.",
        keyShift:
          "The person who stays calmest in a tense room owns the room. Never hand someone else remote control over your nervous system.",
      },
      biologicalTrigger: {
        title: "Vagal Brake & Prefrontal Override",
        summary:
          "Engaging a slow exhale activates the vagus nerve, keeping heart rate steady so the dorsolateral PFC can choose a measured response instead of an amygdala reflex.",
        circuit: "Vagus Nerve (Brake) + dlPFC → Amygdala Inhibition",
        neurotransmitters: ["ACETYLCHOLINE", "GABA"],
        latency: "+1s–2s breath-paced override",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Ventromedial & dorsolateral PFC inhibiting reactive amygdala firing",
          "Vagus nerve stabilizing voice prosody and heart rate",
        ],
        neurochemistry: [
          {
            name: "Acetylcholine (Vagal)",
            role: "Keeps cardiac arousal low so executive speech stays sharp.",
          },
        ],
        evolutionaryPurpose:
          "High-status social navigation rewards calculated restraint over impulsive brawling.",
      },
      everydayMirrors: {
        relationships:
          "De-escalating a heated moment by lowering your voice instead of matching volume.",
        collegeOrWork:
          "Handling a passive-aggressive email with a crisp, neutral reply.",
        socialSituations:
          "Responding to a heckler or tease with a calm smile and a question.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Aligns Greene's emotional self-mastery principles with Gross's (2002) cognitive reappraisal and vagal-regulation research.",
        studies: [
          {
            citation: "Gross, Psychophysiology (2002)",
            finding:
              "Cognitive reappraisal down-regulates emotional reactivity without the physiological cost of expressive suppression.",
            year: 2002,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-comp-1",
        dilemma:
          "Someone makes a snide remark about your work in a group setting. What keeps you in control?",
        options: [
          {
            id: "a",
            text: "Pause for one slow exhale, stay neutral, and ask, 'What specifically would you change?'",
            isCorrect: true,
            explanation:
              "Correct. Calm curiosity keeps your PFC in charge and puts the burden of substance back on them.",
          },
          {
            id: "b",
            text: "Snap back with a personal insult.",
            isCorrect: false,
            explanation:
              "Snapping back hands them control of your nervous system.",
          },
        ],
      },
    ],
  },
];

import type { Lesson } from "@/types/psychology";

export const BARRETT_SAPOLSKY_LESSONS: Lesson[] = [
  {
    id: "lesson-body-budgeting-interoception",
    pillarId: "pillar-mind-body-loop",
    slug: "your-brain-predicts-not-reacts-body-budgeting",
    title: "Your Brain Doesn't React—It Predicts (Body Budgeting)",
    curiosityHook:
      "Why does skipping lunch and sleeping 5 hours make a mildly annoying text from your roommate feel like a full-blown personal attack?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-01-28T09:00:00.000Z",
    storyStage: {
      scene:
        "You slept 5 hours, skipped breakfast, and chugged an iced coffee on an empty stomach. At 2 PM, your roommate leaves a dish in the sink. Suddenly, you feel a wave of fury that feels 100% justified—until you eat a meal and realize an hour later it wasn't even a big deal.",
      question:
        "According to Lisa Feldman Barrett's research, what actually caused that sudden wave of anger?",
      options: [
        {
          id: "opt-1",
          label: "The dirty dish triggered a dedicated 'anger circuit' that has nothing to do with your stomach.",
          isCorrect: false,
          feedback:
            "Your brain doesn't separate physical energy from emotional feelings. Raw bodily discomfort gets woven directly into your emotional experience.",
        },
        {
          id: "opt-2",
          label: "Your 'body budget' was in the red—your brain felt raw physical agitation (interoception) and predicted 'anger at my roommate' as the best explanation.",
          isCorrect: true,
          feedback:
            "Exactly. Barrett calls this allostasis (body budgeting). When your brain detects low energy or high tension, it searches your surroundings for a reason—turning hunger or fatigue into irritability.",
        },
        {
          id: "opt-3",
          label: "Coffee directly creates anger molecules in the prefrontal cortex.",
          isCorrect: false,
          feedback:
            "Caffeine raises arousal, which your brain then has to interpret based on context.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Allostasis & Constructed Emotion",
        summary:
          "Your brain's #1 job isn't thinking—it's running your body's energy budget (allostasis). Every second, it predicts what your heart, lungs, and metabolism need. When your body budget is depleted (poor sleep, dehydration, stress), you feel unpleasant 'affect.' Your brain then constructs an emotion to explain *why* you feel bad.",
        keyShift:
          "Before trusting a sudden wave of dread or irritation, check your body budget: sleep, food, hydration, and movement. Sometimes 'everyone hates me' is actually 'I need a sandwich and 8 hours of sleep.'",
      },
      biologicalTrigger: {
        title: "Interoceptive Network & Predictive Coding",
        summary:
          "Visceromotor regions (anterior insula, anterior cingulate, and orbitofrontal cortex) constantly issue predictions to your organs and compare them against incoming interoceptive signals from the vagus nerve and brainstem.",
        circuit: "Anterior Insula + ACC ↔ Brainstem / Vagus Nerve (Interoception)",
        neurotransmitters: ["CORTISOL", "GLUCOSE", "NOREPINEPHRINE"],
        latency: "+100ms predictive loop",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Interoceptive network (anterior insula + mid-cingulate) tracking heart, gut, and energy",
          "Predictive coding: brain guesses the cause of bodily sensations before sensory data finishes arriving",
        ],
        neurochemistry: [
          {
            name: "Cortisol & Metabolic Signals",
            role: "Signal energy deficits that lower your threshold for negative affect.",
          },
        ],
        evolutionaryPurpose:
          "Predicting energy needs *before* you collapse (allostasis) is far more efficient than waiting for an emergency.",
      },
      everydayMirrors: {
        relationships:
          "Getting into a pointless 11 PM argument when both of you are just exhausted.",
        collegeOrWork:
          "Feeling 'imposter syndrome' or dread at 3 PM simply because you haven't eaten or stood up in 5 hours.",
        socialSituations:
          "Walking into a party already caffeinated and tired, and misreading your racing heart as social anxiety.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Grounded in Barrett's Theory of Constructed Emotion (*How Emotions Are Made*, 2017) and predictive-coding interoception neuroscience.",
        studies: [
          {
            citation: "Barrett, How Emotions Are Made (2017) / Nature Reviews Neuroscience (2015)",
            finding:
              "Synthesized neuroimaging and predictive-coding evidence showing emotions are constructed from interoception (body budgeting) plus conceptual context.",
            year: 2017,
          },
        ],
      },
    },
    causal_timeline: [
      {
        horizon: "1 Second",
        system: "Anterior Insula Prediction",
        mechanism:
          "Brain detects unpleasant bodily affect and predicts an external social cause.",
      },
      {
        horizon: "Minutes",
        system: "Autonomic Shift",
        mechanism:
          "Irritability or dread feels 100% real as heart rate and tension align with the prediction.",
      },
      {
        horizon: "Hours–Days",
        system: "Body Budget Deficit",
        mechanism:
          "Sleep debt and skipped meals keep baseline affect negative.",
      },
      {
        horizon: "Months–Years",
        system: "Metabolic Habits",
        mechanism:
          "Consistent sleep, nutrition, and movement stabilize your baseline emotional weather.",
      },
      {
        horizon: "Evolutionary",
        system: "Allostatic Regulation",
        mechanism:
          "Brains evolved to anticipate energy needs before physical failure.",
      },
    ],
    scenarios: [
      {
        id: "sc-bb-1",
        dilemma:
          "It's 4 PM, you haven't eaten since 9 AM, and you suddenly feel hopeless about your future. What's the smartest first check?",
        options: [
          {
            id: "a",
            text: "Treat it as a possible body-budget deficit—eat, drink water, and re-evaluate in 30 minutes.",
            isCorrect: true,
            explanation:
              "Correct. Separating raw interoceptive depletion from life conclusions prevents false despair.",
          },
          {
            id: "b",
            text: "Make major life decisions right now while you 'feel the truth.'",
            isCorrect: false,
            explanation:
              "Making big decisions on an empty body budget distorts risk and reward.",
          },
        ],
      },
      {
        id: "sc-bb-2",
        dilemma:
          "What does 'interoception' mean?",
        options: [
          {
            id: "a",
            text: "Your brain's ongoing perception of internal bodily states (heartbeat, gut, temperature, energy).",
            isCorrect: true,
            explanation:
              "Yes. Interoception is the raw data stream behind your body budget.",
          },
          {
            id: "b",
            text: "Reading other people's minds.",
            isCorrect: false,
            explanation:
              "It refers to sensing your own internal physiology.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-emotional-granularity",
    pillarId: "pillar-emotional-brain",
    slug: "emotional-granularity-why-naming-feelings-changes-your-brain",
    title: "Emotional Granularity: Why Naming Specific Feelings Calms Your Brain",
    curiosityHook:
      "Two people feel the exact same tight chest before a big presentation. One says 'I'm freaking out'; the other says 'I'm wired and underprepared.' Why does the second person recover twice as fast?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-01-29T09:00:00.000Z",
    storyStage: {
      scene:
        "You're having a rough week. If someone asks how you feel, you just say 'stressed' or 'bad.' Every problem—loneliness, boredom, exhaustion, embarrassment—gets dumped into the same blurry bucket, leaving you with no idea what actually helps.",
      question:
        "What happens when you replace a vague label like 'I feel awful' with a precise one like 'I feel unappreciated and tired'?",
      options: [
        {
          id: "opt-1",
          label: "Nothing—words are just labels after the fact.",
          isCorrect: false,
          feedback:
            "fMRI studies show affect labeling directly reduces amygdala firing and engages prefrontal regulation.",
        },
        {
          id: "opt-2",
          label: "High 'emotional granularity' gives your brain a precise action plan and measurably lowers amygdala reactivity.",
          isCorrect: true,
          feedback:
            "Exactly. Barrett's research shows people with high emotional granularity recover faster from stress because their brain knows *which* specific problem to solve.",
        },
        {
          id: "opt-3",
          label: "It makes you overthink and feel worse.",
          isCorrect: false,
          feedback:
            "Rumination loops make you feel worse; *precise labeling* actually quiets the alarm.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Emotional Granularity as a Precision Tool",
        summary:
          "If your only emotional words are 'good,' 'bad,' and 'stressed,' your brain treats every bad day like a generic emergency. Having high emotional granularity—distinguishing *frustrated* from *disappointed*, or *lonely* from *overstimulated*—lets your brain tailor a specific fix.",
        keyShift:
          "Upgrade your emotional vocabulary. 'I'm stressed' is too blurry to act on; 'I'm overstimulated and need 20 minutes of quiet' tells your nervous system exactly what to do.",
      },
      biologicalTrigger: {
        title: "Affect Labeling & Right VLPFC Braking",
        summary:
          "Putting precise words to an emotional state activates the right ventrolateral prefrontal cortex (rVLPFC), which sends inhibitory signals down to quiet the amygdala.",
        circuit: "Right Ventrolateral PFC (Affect Labeling) → Amygdala (Inhibition)",
        neurotransmitters: ["GABA", "DOPAMINE"],
        latency: "+500ms–2s prefrontal down-regulation",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Right VLPFC translating raw visceral affect into specific conceptual categories",
          "Amygdala activity dropping measurably when feelings are named precisely",
        ],
        neurochemistry: [
          {
            name: "GABA",
            role: "Prefrontal inhibitory signaling that quiets limbic alarm.",
          },
        ],
        evolutionaryPurpose:
          "Fine-grained social concepts let humans coordinate complex needs with precision.",
      },
      everydayMirrors: {
        relationships:
          "Saying 'I feel unheard right now' instead of 'I'm mad at you' invites repair instead of defensiveness.",
        collegeOrWork:
          "Distinguishing 'I'm bored' from 'I'm intimidated by this hard task' stops procrastination.",
        socialSituations:
          "Noticing 'I'm socially drained' vs. 'I'm anxious' lets you leave a party gracefully without self-judgment.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Supported by Barrett's emotional granularity studies and Lieberman's affect-labeling fMRI research.",
        studies: [
          {
            citation: "Lieberman et al., Psychological Science (2007)",
            finding:
              "Putting feelings into words ('affect labeling') reduced amygdala response and increased right VLPFC activity.",
            year: 2007,
          },
          {
            citation: "Kashdan, Barrett & McKnight, Current Directions in Psychological Science (2015)",
            finding:
              "Showed high emotional granularity predicts stronger emotion regulation and resilience.",
            year: 2015,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-eg-1",
        dilemma:
          "You've been procrastinating on a project for two hours and feel vaguely 'stressed.' What's the highest-granularity move?",
        options: [
          {
            id: "a",
            text: "Name the exact flavor: 'I feel overwhelmed because I don't know the first step'—then define one tiny 5-minute step.",
            isCorrect: true,
            explanation:
              "Correct. Precision turns a blurry threat into a solvable problem.",
          },
          {
            id: "b",
            text: "Keep repeating 'I'm so stressed' while scrolling.",
            isCorrect: false,
            explanation:
              "Vague labels keep the alarm ringing without a target.",
          },
        ],
      },
      {
        id: "sc-eg-2",
        dilemma:
          "What happens in the brain when you accurately label an emotion?",
        options: [
          {
            id: "a",
            text: "Right VLPFC activates and dampens amygdala firing.",
            isCorrect: true,
            explanation:
              "Yes—that's the neural mechanism behind 'name it to tame it.'",
          },
          {
            id: "b",
            text: "The amygdala doubles its firing rate.",
            isCorrect: false,
            explanation:
              "Precise labeling reduces amygdala reactivity.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-adolescent-early-20s-brain",
    pillarId: "pillar-neural-engine",
    slug: "why-risk-and-peer-approval-hit-harder-at-20",
    title: "Why Risk & Peer Approval Hit 10x Harder at 20",
    curiosityHook:
      "Why do spontaneous late-night road trips, social dares, and peer approval feel *electrifying* in your early 20s—and why does your brain's 'brake pedal' finish last?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-01-30T09:00:00.000Z",
    storyStage: {
      scene:
        "You're 20, hanging out with friends at midnight. Someone suggests something impulsive—driving two hours to see the sunrise or taking a wild social dare. If you were alone, you'd probably say no. With your friends watching, your chest buzzes and it suddenly feels like the best idea ever.",
      question:
        "What brain timing gap explains why peer presence supercharges risk-taking in your late teens and early 20s?",
      options: [
        {
          id: "opt-1",
          label: "Young adults don't understand risk or consequences.",
          isCorrect: false,
          feedback:
            "In calm solo tests, 20-year-olds assess risk just as accurately as 35-year-olds! The difference appears in *hot*, peer-charged moments.",
        },
        {
          id: "opt-2",
          label: "The dopamine reward system (striatum) is at peak sensitivity, while prefrontal cortex myelination (the brake) is still finishing until ~age 25.",
          isCorrect: true,
          feedback:
            "Exactly. Sapolsky highlights this classic mismatch: a Ferrari engine (hyper-responsive VTA/striatum, especially around peers) paired with brakes that are still being upgraded.",
        },
        {
          id: "opt-3",
          label: "The prefrontal cortex finishes developing at age 12.",
          isCorrect: false,
          feedback:
            "The frontal cortex is the *last* brain region to fully myelinate, continuing into the mid-20s.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Peak Reward Engine + Developing Frontal Brake",
        summary:
          "In your late teens and early 20s, your brain isn't 'broken'—it's built for exploration, novelty, and leaving the nest. Your dopamine system fires harder for new experiences and peer approval than at any other age, while your prefrontal cortex is still wrapping its long-range wiring in myelin.",
        keyShift:
          "Your environment and friend group matter *more* at 20 than almost any other time. Surround yourself with peers whose 'dares' push you toward growth, not regret.",
      },
      biologicalTrigger: {
        title: "Striatal Hyper-Reactivity & Late PFC Myelination",
        summary:
          "Chein et al. (2011) showed that simply having peers watch in an fMRI scanner caused adolescent/young-adult ventral striatum to light up dramatically during risky choices, whereas adult brains showed steady prefrontal gating.",
        circuit: "Ventral Striatum (Peak Dopamine) vs. Late-Maturing dlPFC",
        neurotransmitters: ["DOPAMINE", "OXYTOCIN"],
        latency: "+150ms peer-cued reward spike",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Ventral striatum / Nucleus Accumbens peaking in reward sensitivity",
          "Prefrontal cortex undergoing synaptic pruning and myelination until ~25",
        ],
        neurochemistry: [
          {
            name: "Dopamine",
            role: "Drives intense curiosity, novelty-seeking, and sensitivity to social status.",
          },
        ],
        evolutionaryPurpose:
          "Encourages young adults to leave familiar territory, take creative risks, and build independent social networks.",
      },
      everydayMirrors: {
        relationships:
          "First intense crushes and heartbreaks feel cinematic because limbic reward/pain circuits are turned up.",
        collegeOrWork:
          "The best age to learn new skills, travel, or start bold projects—your brain is literally wired for novelty.",
        socialSituations:
          "Making choices in a group chat vs. alone: peer presence flips the risk-reward dial.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Documented in Sapolsky's *Behave* (Chapter 6) and developmental neuroimaging (Steinberg, Chein, Giedd).",
        studies: [
          {
            citation: "Chein et al., Developmental Science (2011)",
            finding:
              "Peer observation selectively boosted ventral striatum activation and risky driving in youth compared to adults.",
            year: 2011,
          },
        ],
      },
    },
    causal_timeline: [
      {
        horizon: "1 Second",
        system: "Ventral Striatum",
        mechanism:
          "A peer's 'come on, do it' triggers an immediate dopamine surge.",
      },
      {
        horizon: "Minutes",
        system: "Hot vs. Cold Cognition",
        mechanism:
          "Social excitement outcompetes cool, solo risk calculation.",
      },
      {
        horizon: "Months–Years",
        system: "PFC Myelination",
        mechanism:
          "Frontal inhibitory pathways steadily insulate and speed up into the mid-20s.",
      },
      {
        horizon: "Evolutionary",
        system: "Dispersal & Exploration",
        mechanism:
          "Novelty drive pushed young primates to explore new territories and mate outside their natal group.",
      },
    ],
    scenarios: [
      {
        id: "sc-20-1",
        dilemma:
          "How can you use your early-20s neurobiology as a superpower instead of a liability?",
        options: [
          {
            id: "a",
            text: "Channel high novelty-drive into bold learning, travel, and ambitious projects—while picking peers you respect.",
            isCorrect: true,
            explanation:
              "Correct. Peer sensitivity works *positively* too when your circle values growth.",
          },
          {
            id: "b",
            text: "Wait until age 26 to try anything new.",
            isCorrect: false,
            explanation:
              "Your 20s are prime neuroplasticity years for exploration.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-obedience-conformity-context",
    pillarId: "pillar-behavior-habits",
    slug: "why-good-people-conform-obedience-and-context",
    title: 'Why "Good People" Go Along With Cruelty: Obedience & Conformity',
    curiosityHook:
      "You'd never hurt someone on purpose. So why did ordinary people in classic psychology labs—and normal people in everyday group chats—go along with cruelty just because everyone else did?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-01-31T09:00:00.000Z",
    storyStage: {
      scene:
        "You're in a group of 8 people, and 7 of them confidently agree on something you know is wrong—or start piling onto someone unfairly. Your stomach tells you to speak up, yet a weird heaviness pins you to your seat.",
      question:
        "In Solomon Asch's classic conformity experiments, what happened when an individual faced a unanimous group giving an obviously wrong answer?",
      options: [
        {
          id: "opt-1",
          label: "Almost everyone stood their ground and ignored the group.",
          isCorrect: false,
          feedback:
            "Roughly 75% of participants conformed to the obviously wrong group at least once!",
        },
        {
          id: "opt-2",
          label: "Roughly 75% conformed at least once—and fMRI shows disagreeing with a group literally triggers the brain's error and social-pain alarms.",
          isCorrect: true,
          feedback:
            "Exactly. Sapolsky emphasizes that conformity isn't just cowardice—our brains evolved to treat social disagreement like a dangerous error signal.",
        },
        {
          id: "opt-3",
          label: "Only people with low intelligence conformed.",
          isCorrect: false,
          feedback:
            "Conformity occurred across normal, intelligent college students.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "The Power of the Situation (Asch & Milgram)",
        summary:
          "We love to believe character is fixed—that 'good people' always do good. Sapolsky's *Behave* shows how powerfully invisible social context (authority figures, unanimous peers, diffusion of responsibility) bends human behavior. Yet Asch also found a superpower: **one single ally** speaking up drops conformity by ~80%.",
        keyShift:
          "You don't need to be fearless to break groupthink—just being the *first* ally for someone else shatters the illusion of unanimity.",
      },
      biologicalTrigger: {
        title: "dACC Conflict Alarm & Visual-Perception Shift",
        summary:
          "Berns et al. (2005) scanned brains during Asch-style conformity tasks and found that resisting the group activated the amygdala and dACC (social-threat/error alarm), while conforming actually altered early visual-processing areas.",
        circuit: "dACC / Amygdala (Social-Error Alarm) ↔ Prefrontal Independence",
        neurotransmitters: ["NOREPINEPHRINE", "CORTISOL"],
        latency: "+300ms social-conflict appraisal",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Dorsal ACC & amygdala firing when your opinion clashes with a unanimous group",
          "Diffusion of responsibility lowering personal moral salience in crowds",
        ],
        neurochemistry: [
          {
            name: "Norepinephrine & Cortisol",
            role: "Spike when standing alone against a group, making silence feel safer.",
          },
        ],
        evolutionaryPurpose:
          "For social primates, getting exiled from the band was lethal—so agreeing with the group felt safer than being right alone.",
      },
      everydayMirrors: {
        relationships:
          "Going along with a friend group's gossip even when it feels off.",
        collegeOrWork:
          "Staying silent in a meeting when a bad idea has momentum—until one person asks a polite question.",
        socialSituations:
          "Bystander effect: in a crowd, everyone assumes someone else will step in.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Anchored by Asch (1951), Milgram (1963), and Berns et al. (2005) fMRI conformity studies, as synthesized in Sapolsky's *Behave*.",
        studies: [
          {
            citation: "Asch, Groups, Leadership and Men (1951)",
            finding:
              "75% of participants conformed to an obviously wrong majority at least once; having just one dissenting ally slashed conformity dramatically.",
            year: 1951,
          },
          {
            citation: "Berns et al., Biological Psychiatry (2005)",
            finding:
              "Showed independence from group consensus activated amygdala/caudate threat circuits.",
            year: 2005,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-con-grp-1",
        dilemma:
          "A group chat is piling onto someone unfairly. You feel nervous about speaking up alone. What does Asch's research tell you?",
        options: [
          {
            id: "a",
            text: "Even one calm dissenting voice ('Hey, let's hear their side first') breaks unanimity and makes it way easier for others to speak up.",
            isCorrect: true,
            explanation:
              "Correct. Breaking unanimity is the single strongest lever against conformity.",
          },
          {
            id: "b",
            text: "One voice never changes group dynamics.",
            isCorrect: false,
            explanation:
              "Asch showed a single ally cuts conformity by roughly 80%.",
          },
        ],
      },
    ],
  },
];

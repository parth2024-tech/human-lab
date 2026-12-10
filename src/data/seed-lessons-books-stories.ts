import type { Lesson } from "@/types/psychology";

export const BOOK_STORY_LESSONS: Lesson[] = [
  {
    id: "lesson-system1-system2",
    pillarId: "pillar-neural-engine",
    slug: "system-1-vs-system-2-why-brain-picks-easy-answer",
    title: "System 1 vs. System 2: Why Your Brain Picks the Easy Answer First",
    curiosityHook:
      "A bat and a ball cost $1.10 together. The bat costs $1.00 more than the ball. How much does the ball cost? If your brain instantly yelled '10 cents!'—you just caught System 1 in action.",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 4,
    status: "published",
    createdAt: "2026-02-05T09:00:00.000Z",
    storyStage: {
      scene:
        "You're skimming a quiz or reading a text fast. Your eyes hit the bat-and-ball riddle: total is $1.10, bat is $1.00 more than the ball. Before you even try to do math, '10 cents' pops into your head feeling 100% obvious. (Except $0.10 + $1.10 = $1.20—the real answer is 5 cents!)",
      question:
        "Why did your brain jump to '10 cents' so fast without checking the math?",
      options: [
        {
          id: "opt-1",
          label: "Because System 1 (fast autopilot) grabbed an easy, fluent guess, and System 2 (slow checker) was too lazy to double-check.",
          isCorrect: true,
          feedback:
            "Exactly. Daniel Kahneman showed in *Thinking, Fast and Slow* that System 1 runs automatically and loves effortless stories—while System 2 only wakes up when you deliberately slow down.",
        },
        {
          id: "opt-2",
          label: "Because humans can't do basic addition.",
          isCorrect: false,
          feedback:
            "You can do the math easily—your slow System 2 just didn't bother to check System 1's snap guess!",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Fast Autopilot (System 1) vs. Slow Checker (System 2)",
        summary:
          "Think of System 1 as a fast, intuitive reflex that reads faces, finishes sentences, and jumps to conclusions. System 2 is your slow, deliberate focus that does math and checks facts. Because System 2 takes real effort, your brain lets System 1 drive most of the day.",
        keyShift:
          "When an answer feels *too* obvious on a tricky question, pause for 3 seconds and ask System 2 to double-check.",
      },
      biologicalTrigger: {
        title: "Associative Memory vs. Prefrontal Effort",
        summary:
          "System 1 relies on fast associative spreading across cortical memory; System 2 recruits dorsolateral PFC working memory, which feels metabolically effortful.",
        circuit: "Fast Associative Cortex (System 1) vs. dlPFC Working Memory (System 2)",
        neurotransmitters: ["GLUTAMATE", "DOPAMINE"],
        latency: "+100ms snap guess / +1s–3s deliberate check",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Fast associative networks firing effortless pattern-matches",
          "Dorsolateral PFC & ACC waking up when a conflict is detected",
        ],
        neurochemistry: [
          {
            name: "Norepinephrine & Pupil Dilation",
            role: "Kahneman showed pupils literally dilate when System 2 works hard on mental math.",
          },
        ],
        evolutionaryPurpose:
          "Running slow analysis on every tiny choice would paralyze you; fast autopilot saves energy for real emergencies.",
      },
      everydayMirrors: {
        relationships:
          "Jumping to 'they're mad at me' from a 2-word text (System 1) before checking if they're just driving (System 2).",
        collegeOrWork:
          "Misreading a trick exam question because you skimmed it at System 1 speed.",
        socialSituations:
          "Falling for a clickbait headline before checking the source.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "From Daniel Kahneman's *Thinking, Fast and Slow* (2011) and Shane Frederick's Cognitive Reflection Test (2005).",
        studies: [
          {
            citation: "Frederick, Journal of Economic Perspectives (2005)",
            finding:
              "Over 50% of students at top universities gave the intuitive wrong answer ('10 cents') on the bat-and-ball problem.",
            year: 2005,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-s12-1",
        dilemma:
          "You see a shocking post online that makes you instantly angry. What's the System 2 move?",
        options: [
          {
            id: "a",
            text: "Pause 5 seconds and check who posted it and what evidence is missing before sharing.",
            isCorrect: true,
            explanation:
              "Correct. Outrage is System 1's favorite fuel; a 5-second pause lets System 2 check reality.",
          },
          {
            id: "b",
            text: "Repost immediately because it feels true.",
            isCorrect: false,
            explanation:
              "Feeling true is System 1 fluency, not verification.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-loss-aversion",
    pillarId: "pillar-emotional-brain",
    slug: "loss-aversion-why-losing-20-hurts-twice-as-much",
    title: "Loss Aversion: Why Losing $20 Hurts Twice as Much as Finding $20",
    curiosityHook:
      "You find $20 in an old jacket and smile for five minutes. Later that week, you lose $20 out of your pocket and feel annoyed all night. Same $20—why does the loss hit twice as hard?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 4,
    status: "published",
    createdAt: "2026-02-06T09:00:00.000Z",
    storyStage: {
      scene:
        "Someone offers you a coin flip: Heads you win $150, Tails you lose $100. Mathematically, it's a great bet—you come out ahead on average. Yet most people turn it down flat.",
      question:
        "Why do most people reject a 50/50 bet where the upside ($150) is clearly bigger than the downside ($100)?",
      options: [
        {
          id: "opt-1",
          label: "Loss Aversion: psychologically, losing $100 hurts roughly twice as much as winning $100 feels good.",
          isCorrect: true,
          feedback:
            "Exactly. Kahneman & Tversky's Prospect Theory showed humans weigh losses ~2x heavier than equal gains—so a $150 gain barely feels enough to offset a $100 loss.",
        },
        {
          id: "opt-2",
          label: "Because people don't like money.",
          isCorrect: false,
          feedback:
            "We like money—we just hate losing what we already have far more.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Losses Loom Larger Than Gains",
        summary:
          "In *Thinking, Fast and Slow*, Kahneman explains that our brains don't measure outcomes in absolute totals—we measure *changes* from where we are right now. Dropping below zero feels like a threat, while rising above zero feels like a nice bonus.",
        keyShift:
          "When fear of losing (a streak, a comfort zone, a small risk) keeps you stuck, ask: 'If I weren't already holding this, would I choose it today?'",
      },
      biologicalTrigger: {
        title: "Amygdala Loss-Sensitivity vs. Striatal Gain",
        summary:
          "Potential losses trigger stronger amygdala and anterior insula activation than equivalent gains trigger in the ventral striatum.",
        circuit: "Amygdala / Anterior Insula (Loss Threat) vs. Ventral Striatum (Gain)",
        neurotransmitters: ["NOREPINEPHRINE", "DOPAMINE"],
        latency: "+200ms risk appraisal",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Amygdala firing more steeply for potential losses than striatum fires for equal gains",
          "Status quo bias keeping us clinging to mediocre defaults",
        ],
        neurochemistry: [
          {
            name: "Norepinephrine",
            role: "Signals urgency when something you already possess is threatened.",
          },
        ],
        evolutionaryPurpose:
          "For an organism near starvation, losing a day's food can be fatal, whereas finding extra food is just a bonus.",
      },
      everydayMirrors: {
        relationships:
          "Staying in a draining situation simply because you don't want to 'lose' the time already invested.",
        collegeOrWork:
          "Avoiding applying for a stretch opportunity because rejection feels like a loss.",
        socialSituations:
          "Apps using 'Don't lose your streak!' because fear of loss motivates harder than earning a badge.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Core pillar of Kahneman & Tversky's Prospect Theory (1979) and *Thinking, Fast and Slow* (2011).",
        studies: [
          {
            citation: "Kahneman & Tversky, Econometrica (1979)",
            finding:
              "Demonstrated asymmetric value curves where losses loom roughly 2x larger than equivalent gains.",
            year: 1979,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-la-1",
        dilemma:
          "You're hesitating to switch to a better study method because you're afraid of a temporary dip in comfort. What's happening?",
        options: [
          {
            id: "a",
            text: "Loss aversion is exaggerating the short-term dip and hiding the long-term upside.",
            isCorrect: true,
            explanation:
              "Correct. Zooming out to a 6-month view shrinks loss aversion.",
          },
          {
            id: "b",
            text: "Your current method must be objectively perfect.",
            isCorrect: false,
            explanation:
              "Status quo bias often protects mediocre habits.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-two-minute-rule-friction",
    pillarId: "pillar-behavior-habits",
    slug: "two-minute-rule-why-willpower-loses-to-friction",
    title: "The 2-Minute Rule: Why Willpower Loses to Friction",
    curiosityHook:
      "You genuinely want to work out or study after class. Yet at 6 PM, your phone is 6 inches from your hand and your gym bag is in the closet—so you scroll for an hour. Why?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 4,
    status: "published",
    createdAt: "2026-02-07T09:00:00.000Z",
    storyStage: {
      scene:
        "You tell yourself, 'Tonight I'm going to study for 2 hours.' Just thinking about 2 hours feels heavy, so you put it off 'for 10 minutes'—and suddenly it's 10 PM.",
      question:
        "According to James Clear's *Atomic Habits*, what breaks procrastination fastest when you have zero motivation?",
      options: [
        {
          id: "opt-1",
          label: "Shrink the start to 2 minutes ('open the book and read one paragraph') and put the cue right in front of you.",
          isCorrect: true,
          feedback:
            "Exactly. The hardest part of any habit is the *start* (activation energy). Once you're 2 minutes in, basal ganglia momentum takes over.",
        },
        {
          id: "opt-2",
          label: "Double your goal to 4 hours so you feel more pressured.",
          isCorrect: false,
          feedback:
            "Bigger goals raise friction and make your brain avoid starting even harder.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Lower Activation Energy & Redesign Friction",
        summary:
          "In *Atomic Habits*, James Clear shows that human behavior follows the Law of Least Effort. If a good habit takes 5 steps to start and a distraction takes 1 tap, the 1-tap habit wins every time you're tired. Make good habits obvious and 2 minutes to start; make bad habits invisible.",
        keyShift:
          "Don't aim for a heroic 2-hour session on a tired day—aim to *show up for 2 minutes*.",
      },
      biologicalTrigger: {
        title: "Basal Ganglia Initiation & Dopamine Friction",
        summary:
          "High perceived effort triggers ACC effort-avoidance, whereas a tiny 2-minute cue lowers prefrontal resistance so striatal execution can begin.",
        circuit: "Visual Cue → Striatal Initiation (Low Friction) vs. ACC Effort Cost",
        neurotransmitters: ["DOPAMINE", "GABA"],
        latency: "2 minutes to cross activation threshold",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Anterior cingulate cortex weighing effort vs. immediate reward",
          "Dorsal striatum taking over once the first 2 minutes of action begin",
        ],
        neurochemistry: [
          {
            name: "Dopamine",
            role: "Small immediate progress releases a steady approach signal without overwhelm.",
          },
        ],
        evolutionaryPurpose:
          "Conserving calories by avoiding high-effort, uncertain tasks kept ancestors alive.",
      },
      everydayMirrors: {
        relationships:
          "Putting your phone in another room during dinner removes the 1-tap distraction cue.",
        collegeOrWork:
          "Leaving your notebook open on your desk the night before so studying takes zero setup.",
        socialSituations:
          "Setting your gym clothes out by your bed.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Synthesizes James Clear's *Atomic Habits* (2018) with Wood & Neal's context-cue habit research.",
        studies: [
          {
            citation: "Clear, Atomic Habits (2018)",
            finding:
              "Showed reducing friction (2-Minute Rule) and optimizing environmental cues outperform raw willpower.",
            year: 2018,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-2m-1",
        dilemma:
          "You're exhausted after classes and dreading a 10-page essay. How do you apply the 2-Minute Rule?",
        options: [
          {
            id: "a",
            text: "Tell yourself: 'I only have to open the doc and write 3 messy bullet points for 2 minutes.'",
            isCorrect: true,
            explanation:
              "Correct. Crossing the starting line is 80% of the battle.",
          },
          {
            id: "b",
            text: "Wait until you magically feel inspired.",
            isCorrect: false,
            explanation:
              "Action usually creates motivation, not the other way around.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-us-vs-them-150ms",
    pillarId: "pillar-social-bonds",
    slug: "why-us-vs-them-happens-in-150-milliseconds",
    title: "Why 'Us vs. Them' Happens in 150 Milliseconds (And How to Flip It)",
    curiosityHook:
      "Walk into a crowded room and within a sixth of a second—before you know anyone's name—your brain has already sorted people into 'Us' and 'Them.' Why?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-02-08T09:00:00.000Z",
    storyStage: {
      scene:
        "You're at a campus event wearing your club hoodie. Across the room, someone wears a rival team's shirt. Even though you've never met them, your brain registers a tiny flash of distance—yet if you both suddenly get stuck in the same elevator, you're instant allies.",
      question:
        "What does Robert Sapolsky's *Behave* reveal about how fast—and how *flexible*—our Us vs. Them categories are?",
      options: [
        {
          id: "opt-1",
          label: "The brain sorts 'Us' vs. 'Them' in ~150ms, *but* those categories are arbitrary and can flip in seconds when shared goals appear.",
          isCorrect: true,
          feedback:
            "Exactly. Sapolsky shows the tendency to categorize is automatic, but *who* counts as 'Us' is completely flexible—you can recategorize someone from 'Them' to 'Us' in moments.",
        },
        {
          id: "opt-2",
          label: "Us vs. Them categories are permanent from birth.",
          isCorrect: false,
          feedback:
            "They are remarkably arbitrary—even randomly assigned colored wristbands in a lab trigger in-group bias within minutes!",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Automatic Categorization, Flexible Boundaries",
        summary:
          "In *Behave*, Sapolsky explains that our brains are wired to divide the world into 'Us' and 'Them' automatically. The good news: we carry *multiple* identities at once (same city, same hobby, same struggle). Highlighting a shared identity instantly softens the boundary.",
        keyShift:
          "When you feel instant suspicion toward someone different, look for one shared 'Us'—a common goal, taste, or challenge.",
      },
      biologicalTrigger: {
        title: "150ms Fusiform/Amygdala Tagging & Recategorization",
        summary:
          "EEG and fMRI show the brain distinguishes in-group vs. out-group faces in ~150ms, yet putting someone on your 'team' in a game erases that amygdala gap.",
        circuit: "Fusiform Face Area + Amygdala (~150ms) ↔ mPFC Recategorization",
        neurotransmitters: ["OXYTOCIN", "DOPAMINE"],
        latency: "+150ms automatic sort",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Fusiform & amygdala tagging group cues in ~150ms",
          "Medial PFC updating group boundaries when cooperative goals appear",
        ],
        neurochemistry: [
          {
            name: "Oxytocin",
            role: "Strengthens bonding with whoever is currently tagged as 'Us.'",
          },
        ],
        evolutionaryPurpose:
          "Quickly spotting allies vs. strangers helped small bands coordinate.",
      },
      everydayMirrors: {
        relationships:
          "Turning 'me vs. you' in an argument into 'us vs. the problem.'",
        collegeOrWork:
          "Two rival teams uniting instantly when facing a shared deadline.",
        socialSituations:
          "Noticing how arbitrary sports rivalries or online cliques feel once you talk 1-on-1.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Synthesized in Sapolsky's *Behave* (Ch. 11: 'Us Versus Them') from minimal-group and fMRI recategorization studies.",
        studies: [
          {
            citation: "Sapolsky, Behave (2017, Ch. 11)",
            finding:
              "Reviewed how brains sort Us/Them in ~150ms, yet arbitrary team assignments rapidly rewire those same responses.",
            year: 2017,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-uvt-1",
        dilemma:
          "You and a classmate from a different friend group have to co-present tomorrow. Things feel stiff. What flips the switch?",
        options: [
          {
            id: "a",
            text: "Highlight your shared goal ('Let's crush this 5-minute intro together') to create an instant 'Us.'",
            isCorrect: true,
            explanation:
              "Correct. Shared superordinate goals recategorize strangers into allies fast.",
          },
          {
            id: "b",
            text: "Avoid talking until you walk on stage.",
            isCorrect: false,
            explanation:
              "Silence leaves the stranger tag intact.",
          },
        ],
      },
    ],
  },
];

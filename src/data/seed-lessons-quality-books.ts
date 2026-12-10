import type { Lesson } from "@/types/psychology";

export const QUALITY_BOOK_LESSONS: Lesson[] = [
  {
    id: "lesson-gut-brain-enteric-axis",
    pillarId: "pillar-mind-body-loop",
    slug: "why-your-gut-brain-axis-reacts-before-you-explain-why",
    title: "The Gut-Brain Axis: Why Your Stomach Knows Before Your Mind",
    curiosityHook:
      "You haven't even finished reading a bad text or walking into a tense room—so why does your stomach drop or knot up in half a second?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-02-14T09:00:00.000Z",
    storyStage: {
      scene:
        "You're about to walk into a high-stakes meeting or open an important grade. Your conscious mind is still saying 'It's probably fine,' yet your stomach feels hollow and tight—like you just dropped on a roller coaster.",
      question:
        "Why does your digestive tract react so fast to psychological stress?",
      options: [
        {
          id: "opt-1",
          label: "Your gut has its own 100-million-neuron Enteric Nervous System wired directly to the brain via the vagus nerve.",
          isCorrect: true,
          feedback:
            "Exactly. As *OpenStax Anatomy and Physiology* details, the autonomic nervous system and vagus nerve form a two-way highway—sympathetic threat instantly pauses peristalsis and shunts blood away from the stomach.",
        },
        {
          id: "opt-2",
          label: "It's purely your imagination—the stomach has no nerve connections to the brain.",
          isCorrect: false,
          feedback:
            "The gut-brain axis is one of the densest neural highways in the human body.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Two-Way Gut-Brain Signaling",
        summary:
          "Your gut isn't just a food tube—it's lined with an Enteric Nervous System (often called the 'second brain') that talks constantly with your brainstem and insula. When stress hits, digestion is paused so muscles get priority blood flow.",
        keyShift:
          "A knotted stomach before a big moment isn't a sign of weakness—it's just your autonomic system temporarily reallocating energy.",
      },
      biologicalTrigger: {
        title: "Sympathetic Peristalsis Pause & Vagal Feedback",
        summary:
          "Sympathetic norepinephrine inhibits gastric motility and constricts gut blood vessels, while vagal afferents carry that visceral 'drop' straight to the anterior insula.",
        circuit: "Amygdala / Hypothalamus → Sympathetic Chain → Enteric Nervous System",
        neurotransmitters: ["NOREPINEPHRINE", "SEROTONIN (90% IN GUT)", "ACETYLCHOLINE"],
        latency: "+300ms visceral shift",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Enteric Nervous System (myenteric & submucosal plexuses)",
          "Vagus nerve carrying ~80% afferent signals from gut up to brain",
        ],
        neurochemistry: [
          {
            name: "Norepinephrine",
            role: "Slows digestive motility during acute sympathetic arousal.",
          },
        ],
        evolutionaryPurpose:
          "Digesting lunch is useless if you need to sprint or think fast in an emergency.",
      },
      everydayMirrors: {
        relationships:
          "Feeling 'butterflies' before a first date or a heavy stomach during conflict.",
        collegeOrWork:
          "Losing your appetite right before an exam or interview.",
        socialSituations:
          "Noticing your stomach settle within minutes once you feel safe with friends.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Standard human neuroanatomy and autonomic physiology (*OpenStax Anatomy and Physiology*, Ch. 15: Autonomic Nervous System).",
        studies: [
          {
            citation: "OpenStax Anatomy and Physiology (Ch. 15)",
            finding:
              "Details opposing sympathetic (fight-or-flight) and parasympathetic (rest-and-digest) control over enteric motility.",
            year: 2022,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-gb-1",
        dilemma:
          "You have zero appetite right before a big interview. Should you force a heavy meal?",
        options: [
          {
            id: "a",
            text: "Keep it light and hydrate—sympathetic arousal has temporarily paused digestion.",
            isCorrect: true,
            explanation:
              "Correct. Light fuel avoids discomfort while peristalsis is slowed.",
          },
          {
            id: "b",
            text: "Eat a huge greasy meal to 'force' calm.",
            isCorrect: false,
            explanation:
              "Heavy food sits in a paused stomach and increases nausea.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-active-listening-perception-check",
    pillarId: "pillar-social-bonds",
    slug: "active-listening-vs-waiting-to-talk",
    title: "Active Listening vs. Waiting to Talk: Why People Feel Instantly Heard",
    curiosityHook:
      "Why do some conversations leave you feeling drained—like the other person was just waiting for you to stop breathing so they could talk—while 5 minutes with someone else feels effortless?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 4,
    status: "published",
    createdAt: "2026-02-15T09:00:00.000Z",
    storyStage: {
      scene:
        "You're venting about a frustrating day to a friend. Halfway through your sentence, they jump in with 'Oh yeah, that reminds me of when I...'—and suddenly the conversation is about them.",
      question:
        "What is the simplest communication habit that makes people feel genuinely understood?",
      options: [
        {
          id: "opt-1",
          label: "Paraphrasing & Perception Checking: briefly reflecting back what they meant in your own words before sharing your take.",
          isCorrect: true,
          feedback:
            "Exactly. As *Communication Textbook* highlights, paraphrasing proves you decoded their meaning—not just their words—and drops defensive tension immediately.",
        },
        {
          id: "opt-2",
          label: "Immediately offering 5 unsolicited solutions.",
          isCorrect: false,
          feedback:
            "Jumping straight to fixing often makes the speaker feel dismissed.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Closing the Feedback Loop",
        summary:
          "Most people listen at 25% capacity because they're rehearsing their own reply. Active listening uses **paraphrasing** ('So it sounds like...') and **perception checking** ('Am I reading that right?') to confirm shared meaning before reacting.",
        keyShift:
          "Before giving advice or sharing your story, spend 10 seconds reflecting their core point back to them.",
      },
      biologicalTrigger: {
        title: "Social Safety & Oxytocinergic Co-Regulation",
        summary:
          "Feeling accurately understood quiets amygdala/dACC threat vigilance and engages ventral vagal social-engagement circuits.",
        circuit: "Accurate Mirroring → Reduced Speaker dACC → Vagal Safety",
        neurotransmitters: ["OXYTOCIN", "DOPAMINE"],
        latency: "Immediate conversational rapport",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Working memory freed from rehearsing your own comeback",
          "Social reward circuits firing when someone feels accurately mirrored",
        ],
        neurochemistry: [
          {
            name: "Oxytocin",
            role: "Supports trust and openness when a listener signals genuine attunement.",
          },
        ],
        evolutionaryPurpose:
          "Coordinated group survival depends on accurate shared understanding.",
      },
      everydayMirrors: {
        relationships:
          "Saying 'So you're feeling stretched thin, not mad at me?' before defending yourself.",
        collegeOrWork:
          "Summarizing a teammate's requirement in a meeting so zero time is wasted building the wrong thing.",
        socialSituations:
          "Asking one curious follow-up question instead of pivoting to yourself.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Core interpersonal communication principle (*Communication Textbook* — Listening & Perception Checking).",
        studies: [
          {
            citation: "Communication Textbook (Interpersonal Listening)",
            finding:
              "Paraphrasing and perception checking significantly reduce interpersonal misunderstanding and defensiveness.",
            year: 2020,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-al-1",
        dilemma:
          "A friend says 'I don't even know if I want to stay in this major anymore.' What's the best first response?",
        options: [
          {
            id: "a",
            text: "'Sounds like you're feeling burned out or questioning if it fits—what's been weighing on you most?'",
            isCorrect: true,
            explanation:
              "Correct. Reflects emotion + invites them to clarify.",
          },
          {
            id: "b",
            text: "'You shouldn't quit, I loved my classes!'",
            isCorrect: false,
            explanation:
              "Dismisses their experience and shifts focus to you.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-strawman-false-dilemma",
    pillarId: "pillar-neural-engine",
    slug: "strawman-and-false-dilemma-how-arguments-hijack-logic",
    title: "Strawman & False Dilemma: How Bad Arguments Hijack Your Brain",
    curiosityHook:
      "Ever been in a debate where someone twists your reasonable point into an extreme cartoon—or forces you into 'either you agree with me or you're against us'?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 4,
    status: "published",
    createdAt: "2026-02-16T09:00:00.000Z",
    storyStage: {
      scene:
        "You say, 'I think we should spend a little less on takeout this month.' Someone replies, 'Oh, so you want us to starve on plain rice forever?' Suddenly you're defending something you never said.",
      question:
        "Which two classic logical fallacies just hijacked the conversation?",
      options: [
        {
          id: "opt-1",
          label: "A Strawman (distorting your point into an easy-to-attack extreme) and a False Dilemma (pretending only two extreme options exist).",
          isCorrect: true,
          feedback:
            "Spot on. *Introduction to Logic and Critical Thinking* shows these fallacies work because System 1 reacts to the dramatic cartoon instead of the actual claim.",
        },
        {
          id: "opt-2",
          label: "Purely mathematical errors.",
          isCorrect: false,
          feedback:
            "They are informal reasoning fallacies that exploit emotional framing.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Spotting Cartoon Arguments",
        summary:
          "A **Strawman** replaces your real argument with a weaker, exaggerated version. A **False Dilemma** hides all middle-ground options ('Either X or disaster'). Naming the trick calmly keeps you from getting dragged into defending nonsense.",
        keyShift:
          "Never defend the cartoon. Calmly say: 'That's not what I'm saying—my actual point is...'",
      },
      biologicalTrigger: {
        title: "System 1 Emotional Framing",
        summary:
          "Extreme binary framing triggers amygdala salience, pulling attention away from nuanced prefrontal evaluation.",
        circuit: "Binary Extreme Frame → Amygdala Salience vs. dlPFC Nuance",
        neurotransmitters: ["NOREPINEPHRINE", "GLUTAMATE"],
        latency: "+200ms framing hijack",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Prefrontal working memory derailed when forced to defend an exaggerated claim",
        ],
        neurochemistry: [
          {
            name: "Norepinephrine",
            role: "Spikes when you feel misrepresented, tempting you into reactive arguing.",
          },
        ],
        evolutionaryPurpose:
          "Binary 'friend vs. foe' shortcuts are fast, even when reality is nuanced.",
      },
      everydayMirrors: {
        relationships:
          "'So you never care about my feelings?' during a minor scheduling mix-up.",
        collegeOrWork:
          "'Either we ship this buggy feature today or the whole company fails.'",
        socialSituations:
          "Online comment sections turning nuanced takes into extreme caricatures.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Standard informal logic (*Introduction to Logic and Critical Thinking* — Informal Fallacies).",
        studies: [
          {
            citation: "Introduction to Logic and Critical Thinking",
            finding:
              "Documents how Strawman and False Dilemma distort premise-conclusion validity in everyday discourse.",
            year: 2020,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-log-1",
        dilemma:
          "A teammate says 'Either we rewrite the entire app from scratch or we're stuck with slow code.' How do you respond?",
        options: [
          {
            id: "a",
            text: "Point out the middle ground: 'Those aren't our only two options—we can profile and fix the top 2 bottlenecks this week.'",
            isCorrect: true,
            explanation:
              "Correct. Breaking a false dilemma opens practical solutions.",
          },
          {
            id: "b",
            text: "Accept the binary and argue for 2 hours.",
            isCorrect: false,
            explanation:
              "Debating inside a false binary wastes time.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-star-story-memory-science",
    pillarId: "pillar-behavior-habits",
    slug: "star-method-through-brain-science-stories-beat-buzzwords",
    title: "The STAR Method Through Brain Science: Why Stories Beat Buzzwords",
    curiosityHook:
      "Why do interviewers forget 90% of candidates who say 'I'm a hardworking team player,' yet remember the one candidate who told a 60-second story about fixing a real mess?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 4,
    status: "published",
    createdAt: "2026-02-17T09:00:00.000Z",
    storyStage: {
      scene:
        "You're asked 'Tell me about a time you handled a tough deadline.' Candidate A says 'I'm very organized and good under pressure.' Candidate B walks through Situation → Task → Action → Result in 60 seconds.",
      question:
        "Why does the STAR story stick in the interviewer's brain so much better than adjectives?",
      options: [
        {
          id: "opt-1",
          label: "Episodic Memory & Narrative Fluency: human brains evolved to remember concrete cause-and-effect stories, not abstract self-ratings.",
          isCorrect: true,
          feedback:
            "Exactly. *Interview Toolkit* pairs with *OpenStax Psychology 2e* (Memory): concrete sensory and action details create rich hippocampal retrieval cues.",
        },
        {
          id: "opt-2",
          label: "Interviewers hate adjectives.",
          isCorrect: false,
          feedback:
            "Adjectives just aren't verifiable or memorable without a concrete episode.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Concrete Episodes > Abstract Claims",
        summary:
          "Saying 'I'm a leader' forces the interviewer to take your word for it. Walking through **Situation → Task → Action → Result (STAR)** lets their brain *simulate* you solving the problem—making competence feel undeniable.",
        keyShift:
          "Keep Situation + Task to 15 seconds, spend 35 seconds on *your specific Action*, and close with a concrete Result.",
      },
      biologicalTrigger: {
        title: "Hippocampal Episodic Encoding",
        summary:
          "Sequential stories with a problem, action, and resolution activate narrative-comprehension networks and encode far more reliably than isolated trait words.",
        circuit: "Narrative Sequence → Hippocampus + mPFC Episodic Encoding",
        neurotransmitters: ["DOPAMINE", "GLUTAMATE"],
        latency: "60-second structured recall",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Hippocampus binding Situation, Action, and Result into a memorable episode",
        ],
        neurochemistry: [
          {
            name: "Dopamine",
            role: "Resolution of a clear problem-action-result arc feels satisfying to the listener.",
          },
        ],
        evolutionaryPurpose:
          "Humans passed down survival knowledge through stories long before bullet points existed.",
      },
      everydayMirrors: {
        relationships:
          "Explaining what you need with a specific example instead of vague labels.",
        collegeOrWork:
          "Answering behavioral interview questions in 60–90 seconds without rambling.",
        socialSituations:
          "Telling a punchy story with a clear setup and payoff.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Combines *Interview Toolkit* STAR structure with *OpenStax Psychology 2e* (Ch. 8: Memory & Episodic Encoding).",
        studies: [
          {
            citation: "OpenStax Psychology 2e (Ch. 8) & Interview Toolkit",
            finding:
              "Concrete, self-generated episodic narratives show superior recall and persuasion over abstract trait lists.",
            year: 2020,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-star-1",
        dilemma:
          "You're telling a STAR story and realize you've spent 60 seconds just explaining the background. What should you do?",
        options: [
          {
            id: "a",
            text: "Jump straight to 'So what I specifically did was...' and land on the Result.",
            isCorrect: true,
            explanation:
              "Correct. Interviewers hire you for your *Action* and *Result*, not background trivia.",
          },
          {
            id: "b",
            text: "Keep adding more background details.",
            isCorrect: false,
            explanation:
              "Overlong setups lose the listener's working memory.",
          },
        ],
      },
    ],
  },
];

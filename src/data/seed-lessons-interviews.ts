import type { Lesson } from "@/types/psychology";

export const INTERVIEW_POV_LESSONS: Lesson[] = [
  {
    id: "lesson-interview-mind-blank",
    pillarId: "pillar-mind-body-loop",
    slug: "interview-nerves-why-your-brain-blanks-under-pressure",
    title: "Interview Nerves: Why Your Brain Blanks When Someone Evaluates You",
    curiosityHook:
      "You practiced your answer ten times in your room. Then the interviewer asks the exact same question—and your mind suddenly goes completely blank. Why?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-02-10T09:00:00.000Z",
    storyStage: {
      scene:
        "You're on a video call or across a desk. The interviewer leans in and asks, 'Tell me about a time you solved a hard problem.' You *know* three great stories—yet for five agonizing seconds, your brain feels like an empty whiteboard and your heart thuds in your ears.",
      question:
        "What actually knocked your practiced answer offline in that moment?",
      options: [
        {
          id: "opt-1",
          label: "Social-evaluative threat spiked norepinephrine, temporarily gating your prefrontal working memory—and trying to 'calm down' made it worse.",
          isCorrect: true,
          feedback:
            "Exactly. High norepinephrine floods the dorsolateral PFC, temporarily blocking retrieval. Alison Wood Brooks (2014) showed reframing nerves as 'I am excited' works far better than fighting the arousal.",
        },
        {
          id: "opt-2",
          label: "You didn't actually know the material.",
          isCorrect: false,
          feedback:
            "You knew it—the knowledge was just temporarily gated by acute sympathetic arousal.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Working-Memory Gating & The 'I Am Excited' Shift",
        summary:
          "Interviews combine three stress triggers: unpredictability, evaluation, and high stakes. Telling yourself 'calm down' rarely works because your heart is already racing. Instead, reappraising that exact adrenaline as *excited readiness* keeps your prefrontal cortex online.",
        keyShift:
          "Say 'That's a great question—let me take 3 seconds to organize my thoughts,' take one slow exhale, and start with the headline.",
      },
      biologicalTrigger: {
        title: "Locus Coeruleus Norepinephrine Surge",
        summary:
          "Excess norepinephrine binds alpha-1 receptors in the dorsolateral PFC, temporarily impairing working-memory retrieval until a slow exhale engages the vagal brake.",
        circuit: "Social-Evaluative Threat → Locus Coeruleus → dlPFC Gating",
        neurotransmitters: ["NOREPINEPHRINE", "CORTISOL", "ACETYLCHOLINE"],
        latency: "+500ms retrieval block / 3s exhale reset",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Trier Social Stress Test (TSST) showing social evaluation spikes cortisol & norepinephrine",
          "Vagal exhale restoring dlPFC working-memory access",
        ],
        neurochemistry: [
          {
            name: "Norepinephrine",
            role: "Moderate levels sharpen focus; excessive spikes blur working memory.",
          },
        ],
        evolutionaryPurpose:
          "Acute threat prioritizes fast reflexes over rehearsed storytelling.",
      },
      everydayMirrors: {
        relationships:
          "Forgetting what you wanted to say during a serious relationship talk.",
        collegeOrWork:
          "Live coding or case-study interviews where someone watches you think.",
        socialSituations:
          "Introducing yourself in a circle when everyone turns to look at you.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Grounded in Brooks (2014) anxiety-reappraisal experiments and Arnsten's prefrontal catecholamine research.",
        studies: [
          {
            citation: "Brooks, Journal of Experimental Psychology: General (2014)",
            finding:
              "Saying 'I am excited' before high-stakes speaking improved performance and confidence compared to 'calm down.'",
            year: 2014,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-int-1",
        dilemma:
          "Mid-interview, you blank on a technical detail you know well. What's the sharpest recovery?",
        options: [
          {
            id: "a",
            text: "Pause 2 seconds, exhale slowly, and narrate your thought process out loud ('Let's break this down from first principles').",
            isCorrect: true,
            explanation:
              "Correct. Narrating structure buys time for retrieval and shows calm problem-solving.",
          },
          {
            id: "b",
            text: "Panic-apologize repeatedly and rush random words.",
            isCorrect: false,
            explanation:
              "Rushing keeps norepinephrine high and clouds your working memory.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-interview-peak-end",
    pillarId: "pillar-neural-engine",
    slug: "peak-end-rule-in-interviews",
    title: "The Peak-End Rule in Interviews: Why the First & Last 2 Minutes Rule",
    curiosityHook:
      "You answered 8 interview questions decently, stumbled a bit in the middle, and ended with a sharp, memorable question. Why did the interviewer walk away thinking you crushed it?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 4,
    status: "published",
    createdAt: "2026-02-11T09:00:00.000Z",
    storyStage: {
      scene:
        "A 45-minute interview wraps up. You're replaying the one awkward pause from minute 20. Meanwhile, the interviewer's notes highlight your strong opening story and the thoughtful question you asked right before hanging up.",
      question:
        "How does Daniel Kahneman's Peak-End Rule shape how interviewers remember you?",
      options: [
        {
          id: "opt-1",
          label: "Interviewers don't average all 45 minutes—their memory is anchored by the emotional *Peak* (best/worst moment) and the *End*.",
          isCorrect: true,
          feedback:
            "Exactly. In *Thinking, Fast and Slow*, Kahneman showed that 'Remembering Self' judges an experience by its peak intensity and its ending—not its average.",
        },
        {
          id: "opt-2",
          label: "Every single minute is weighted equally in human memory.",
          isCorrect: false,
          feedback:
            "Human memory compresses experiences around peaks and endings.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Design the Peak & Own the Ending",
        summary:
          "You don't need a flawless 45 minutes to win an interview. You need one vivid, specific **Peak** story (a real problem you solved with clear impact) and a strong **End** (curious, well-researched questions that leave the interviewer feeling energized).",
        keyShift:
          "Never say 'No, I think you covered everything' at the end of an interview. Always close with 2 sharp questions that create a strong final impression.",
      },
      biologicalTrigger: {
        title: "Hippocampal Consolidation & Recency Bias",
        summary:
          "High-salience moments (peaks) and the final minutes before context-switching (recency) receive priority encoding in hippocampal memory.",
        circuit: "Salience Peak + Recency → Hippocampal Impression Encoding",
        neurotransmitters: ["DOPAMINE", "NOREPINEPHRINE"],
        latency: "Post-interview memory consolidation",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Peak-End Rule biasing retrospective evaluation",
          "Serial position recency effect strengthening the final 2 minutes",
        ],
        neurochemistry: [
          {
            name: "Dopamine",
            role: "Spikes when a candidate delivers an unexpectedly clear, insightful closing question.",
          },
        ],
        evolutionaryPurpose:
          "Remembering the peak danger/reward and final outcome of an event is more efficient than storing every second.",
      },
      everydayMirrors: {
        relationships:
          "Ending a tough conversation on a warm note shapes how both people remember the whole talk.",
        collegeOrWork:
          "Asking 'What does success look like in the first 90 days?' at the end of an interview.",
        socialSituations:
          "Leaving a good impression by ending coffee chats with genuine curiosity.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "From Daniel Kahneman's *Thinking, Fast and Slow* (Ch. 35–36: Experiencing vs. Remembering Self).",
        studies: [
          {
            citation: "Kahneman et al., Psychological Science (1993)",
            finding:
              "Demonstrated that retrospective evaluations are dominated by peak intensity and the ending rather than total duration.",
            year: 1993,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-pe-1",
        dilemma:
          "You stumbled on one question at minute 20, and now the interviewer asks, 'Do you have any questions for us?' What should you do?",
        options: [
          {
            id: "a",
            text: "Ask a thoughtful, specific question about their team's current challenge to create a strong Peak-End close.",
            isCorrect: true,
            explanation:
              "Correct. A sharp ending often outweighs a mid-interview stumble.",
          },
          {
            id: "b",
            text: "Apologize again for minute 20 and say 'No questions.'",
            isCorrect: false,
            explanation:
              "Re-highlighting a stumble at the very end locks it in as the final memory.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-interview-reading-interviewer",
    pillarId: "pillar-behavior-habits",
    slug: "reading-the-interviewer-without-overthinking",
    title: "Reading the Interviewer Without Overthinking: Baseline vs. Myths",
    curiosityHook:
      "Your interviewer crosses their arms, looks away while taking notes, and says 'Okay.' Why does your brain instantly assume they hate your answer—when they're probably just thinking?",
    evidenceTier: "MYTH_CHECK",
    readingMinutes: 4,
    status: "published",
    createdAt: "2026-02-12T09:00:00.000Z",
    storyStage: {
      scene:
        "You're explaining your favorite project. Halfway through, the interviewer leans back, crosses their arms, and stares at their second monitor without smiling. Your stomach drops and you start rushing your words.",
      question:
        "What does crossed arms or looking away in an interview most often mean?",
      options: [
        {
          id: "opt-1",
          label: "They are concentrating, typing notes, or simply comfortable—not secretly rejecting you.",
          isCorrect: true,
          feedback:
            "Exactly. Both Ekman's research and modern nonverbal science warn against reading single postures as rejection. Looking away often reduces visual load while thinking.",
        },
        {
          id: "opt-2",
          label: "Crossed arms always mean hostility and defensiveness.",
          isCorrect: false,
          feedback:
            "That's a pop-psych myth. People cross their arms when listening intently or when a room is cold.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "The Spotlight Effect & Poker-Face Bias",
        summary:
          "Many interviewers intentionally keep a neutral 'poker face' so they stay fair across candidates. Under stress, your Spotlight Effect misreads neutral concentration as disapproval. Instead of decoding posture, watch *engagement*: are they asking follow-up questions?",
        keyShift:
          "Treat a neutral interviewer face as 'focused,' not 'hostile.' Keep your pace steady and check in: 'Does that answer what you were looking for?'",
      },
      biologicalTrigger: {
        title: "Ambiguity Threat Bias",
        summary:
          "When social feedback is neutral or ambiguous, an anxious salience network defaults to negative threat interpretation.",
        circuit: "Ambiguous Facial Cue → Salience Network Negative Bias",
        neurotransmitters: ["NOREPINEPHRINE"],
        latency: "+200ms threat misattribution",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Amygdala interpreting neutral faces as mild threat under evaluative stress",
          "Spotlight Effect overestimating how harshly observers judge minor pauses",
        ],
        neurochemistry: [
          {
            name: "Norepinephrine",
            role: "Heightens sensitivity to neutral expressions during interviews.",
          },
        ],
        evolutionaryPurpose:
          "Erring on the side of caution around ambiguous expressions.",
      },
      everydayMirrors: {
        relationships:
          "Assuming a quiet partner is upset when they're just tired.",
        collegeOrWork:
          "An interviewer typing notes on another screen during a Zoom call.",
        socialSituations:
          "Mistaking someone's resting thinking face for annoyance.",
      },
      labEvidence: {
        confidence: "MYTH_CHECK",
        confidenceSummary:
          "Debunks pop-psych posture myths; aligns with Gilovich's Spotlight Effect and Ekman's warning against context-free reading.",
        studies: [
          {
            citation: "Gilovich, Medvec & Savitsky, JPSP (2000)",
            finding:
              "People consistently overestimate how much observers notice or negatively judge their behavior.",
            year: 2000,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-ri-1",
        dilemma:
          "Your interviewer hasn't smiled for 5 minutes and is looking down at their notepad. What should you do?",
        options: [
          {
            id: "a",
            text: "Stay steady, finish your point clearly, and ask if they'd like you to dive deeper into any part.",
            isCorrect: true,
            explanation:
              "Correct. Checking in invites verbal clarity instead of guessing from posture.",
          },
          {
            id: "b",
            text: "Assume you failed and cut your remaining answers short.",
            isCorrect: false,
            explanation:
              "Self-sabotaging over a neutral poker face costs you real opportunities.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-interview-framing-anchor",
    pillarId: "pillar-behavior-habits",
    slug: "tell-me-about-yourself-framing-and-anchoring",
    title: "The 'Tell Me About Yourself' Anchor: How Framing Changes How Smart You Sound",
    curiosityHook:
      "Two candidates built the exact same project. Candidate A lists tools chronologically; Candidate B opens with the problem they solved and its impact. Why does Candidate B sound twice as senior?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 4,
    status: "published",
    createdAt: "2026-02-13T09:00:00.000Z",
    storyStage: {
      scene:
        "The interview starts: 'So, tell me about yourself.' Candidate A says, 'I'm a junior, I took Data Structures, then I used React and Node.' Candidate B says, 'I build fast, user-friendly web apps—most recently I built a psychology platform used to visualize mind-body loops.'",
      question:
        "Why does Candidate B's 20-second opener change how the interviewer hears the rest of the interview?",
      options: [
        {
          id: "opt-1",
          label: "Anchoring & Framing: your opening 30 seconds set a mental anchor that colors how the interviewer interprets every answer afterward.",
          isCorrect: true,
          feedback:
            "Exactly. Kahneman's System 1 latches onto the first clear frame ('problem-solver who ships') and interprets later details through that lens.",
        },
        {
          id: "opt-2",
          label: "Because interviewers only care about buzzwords.",
          isCorrect: false,
          feedback:
            "It's not buzzwords—it's framing around *problems solved* rather than a dry list of classes.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "First-Impression Anchoring & Cognitive Fluency",
        summary:
          "System 1 loves clear, effortless stories (cognitive fluency). When you open with *who you help* or *what problem you solve*, the interviewer's brain anchors on competence—and gives you the benefit of the doubt on harder questions later.",
        keyShift:
          "Use the 3-beat frame: **Present** (what you focus on) → **Proof** (one concrete thing you built/solved) → **Future** (why this role excites you).",
      },
      biologicalTrigger: {
        title: "Prefrontal Schema Priming",
        summary:
          "Early conceptual frames prime associative networks in the temporal/prefrontal cortex, shaping how ambiguous later answers are categorized.",
        circuit: "Opening Frame → Associative Schema Priming → Impression Persistence",
        neurotransmitters: ["DOPAMINE", "GLUTAMATE"],
        latency: "First 30 seconds of conversation",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Anchoring heuristic biasing subsequent evaluation",
          "Cognitive fluency making clear, structured answers feel more trustworthy",
        ],
        neurochemistry: [
          {
            name: "Dopamine",
            role: "Fluent, easy-to-follow stories feel rewarding to the listener's brain.",
          },
        ],
        evolutionaryPurpose:
          "Rapidly sizing up a potential ally's competence from early signals.",
      },
      everydayMirrors: {
        relationships:
          "Starting a tough talk with 'I care about us and want to solve this' frames the whole conversation.",
        collegeOrWork:
          "Leading a resume or portfolio with outcomes before listing tools.",
        socialSituations:
          "Answering 'What do you do?' with an interesting problem you work on rather than a dry title.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Grounded in Kahneman's *Thinking, Fast and Slow* (Ch. 11: Anchors & Ch. 5: Cognitive Ease).",
        studies: [
          {
            citation: "Tversky & Kahneman, Science (1974)",
            finding:
              "Demonstrated how initial anchors powerfully bias subsequent judgments even when people try to adjust.",
            year: 1974,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-fa-1",
        dilemma:
          "An interviewer asks 'Tell me about yourself.' Which opener sets the strongest anchor?",
        options: [
          {
            id: "a",
            text: "'I'm a builder focused on human-centered web apps—recently I shipped a full-stack psychology platform, and I'm excited to bring that product focus here.'",
            isCorrect: true,
            explanation:
              "Correct. Clear, outcome-driven, and easy for System 1 to remember.",
          },
          {
            id: "b",
            text: "'I was born in 2005 and I've taken 12 college courses so far.'",
            isCorrect: false,
            explanation:
              "Chronological trivia wastes your strongest anchoring window.",
          },
        ],
      },
    ],
  },
];

import type { BookHub, CrossBookBridge } from "@/types/psychology";

export const SEED_BOOKS: BookHub[] = [
  {
    id: "book-behave",
    slug: "behave",
    title: "Behave: The Biology of Humans at Our Best and Worst",
    author: "Robert M. Sapolsky",
    year: 2017,
    pillar_focus: "Multi-Timescale Neurobiology & Hormones",
    core_thesis:
      "No single brain region or hormone explains why someone acted generously or cruelly in a given moment. To understand any human behavior, you must zoom out across timescales—from neural firing one second before, to hormones hours earlier, to early-20s brain maturation and evolutionary selection. Biology never acts in a vacuum; social context determines what our hormones and circuits amplify.",
    cheat_sheet: [
      {
        section: "1 Second Before",
        key_idea: "Amygdala vs. Prefrontal Brake",
        mechanism: "Subcortical threat circuits fire in ~50ms; dlPFC needs ~300ms to inhibit impulses.",
        everyday_takeaway: "Pause before reacting when startled or provoked.",
      },
      {
        section: "Hours to Days",
        key_idea: "Hormones as Context Amplifiers",
        mechanism: "Testosterone amplifies status defense; oxytocin sharpens Us vs. Them boundaries.",
        everyday_takeaway: "Ask what behavior earns status in your environment.",
      },
      {
        section: "Early 20s Brain",
        key_idea: "Peak Striatum, Maturing Brake",
        mechanism: "Peer-sensitive dopamine peaks while PFC myelination finishes around age 25.",
        everyday_takeaway: "Choose peers whose norms pull you toward growth.",
      },
      {
        section: "Chronic Stress",
        key_idea: "Asymmetric Remodeling",
        mechanism: "Prolonged cortisol expands amygdala branches while shrinking hippocampal memory.",
        everyday_takeaway: "Protect sleep, autonomy, and social allies to buffer stress.",
      },
    ],
    related_lesson_slugs: [
      "why-testosterone-amplifies-status-not-just-aggression",
      "the-dark-side-of-oxytocin-us-vs-them",
      "how-social-hierarchy-and-chronic-stress-reshape-the-body",
      "neuroplasticity-under-pressure-chronic-stress-amygdala",
      "why-risk-and-peer-approval-hit-harder-at-20",
      "why-good-people-conform-obedience-and-context",
    ],
    quotes: [
      {
        id: "q-behave-1",
        text: "Testosterone doesn't cause aggression; it makes you more sensitive to status challenges.",
        chapter: "Ch. 4",
        page_or_context: "Hormones & Behavior synthesis",
      },
      {
        id: "q-behave-2",
        text: "To understand why a behavior occurred, look one second before, hours before, and millennia before.",
        chapter: "Ch. 1",
        page_or_context: "Multi-timescale framework",
      },
    ],
  },
  {
    id: "book-emotions-revealed",
    slug: "emotions-revealed",
    title: "Emotions Revealed",
    author: "Paul Ekman",
    year: 2003,
    pillar_focus: "Facial Signals, Triggers & Refractory Periods",
    core_thesis:
      "Emotions evolved as fast automatic programs that mobilize us for urgent life tasks without waiting for slow deliberation. Once triggered, an emotion creates a temporary refractory period that filters perception and leaks across facial muscles faster than conscious masking. Modern affective science pairs these physiological insights with contextual awareness—recognizing that faces reveal tension, not lie detection.",
    cheat_sheet: [
      {
        section: "Refractory Period",
        key_idea: "Mood-Congruent Tunnel Vision",
        mechanism: "Arousal filters out facts that contradict the active emotion for 5–20 minutes.",
        everyday_takeaway: "Never send a heated reply during minute two of an argument.",
      },
      {
        section: "Duchenne Signal",
        key_idea: "Eyes vs. Mouth",
        mechanism: "Voluntary smiles move the mouth; genuine joy recruits orbicularis oculi around the eyes.",
        everyday_takeaway: "Use eye crinkles as a clue—while remembering context matters.",
      },
      {
        section: "Microexpressions",
        key_idea: "Concealed Emotion ≠ Lying",
        mechanism: "Subcortical flashes (0.04–0.5s) leak suppressed stress, not dishonesty.",
        everyday_takeaway: "Respond to leaked tension with safety, not accusation.",
      },
      {
        section: "Contempt",
        key_idea: "Asymmetrical Superiority",
        mechanism: "One-sided lip tightening signals moral disdain and predicts bond breakdown.",
        everyday_takeaway: "Critique specific behaviors, never the person's worth.",
      },
    ],
    related_lesson_slugs: [
      "the-emotional-refractory-period-when-angry",
      "polite-smiles-vs-real-joy-duchenne-signal",
      "half-second-leaks-what-microexpressions-actually-reveal",
      "moral-disgust-and-contempt-relationship-predictor",
    ],
    quotes: [
      {
        id: "q-ekman-1",
        text: "During the refractory period, our thinking cannot incorporate information that does not fit the emotion.",
        chapter: "Ch. 2",
        page_or_context: "Emotional Refractory Period",
      },
      {
        id: "q-ekman-2",
        text: "A microexpression reveals an emotion a person is trying to conceal, not why they are concealing it.",
        chapter: "Ch. 10",
        page_or_context: "Facial Leakage vs. Deception",
      },
    ],
  },
  {
    id: "book-thinking-fast-and-slow",
    slug: "thinking-fast-and-slow",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    year: 2011,
    pillar_focus: "Dual-Process Cognition, Biases & Effortful Control",
    core_thesis:
      "Human judgment runs on two interacting modes: fast, automatic, intuitive System 1 and slow, effortful, analytical System 2. System 1 is brilliant at pattern-matching but routinely substitutes easy questions for hard ones, creating predictable cognitive illusions. While later replications trimmed some early priming claims, the core tension between fast heuristics and costly executive control remains foundational.",
    cheat_sheet: [
      {
        section: "System 1 vs. System 2",
        key_idea: "Fast Autopilot vs. Slow Brake",
        mechanism: "System 1 fires effortlessly; System 2 requires working memory and metabolic effort.",
        everyday_takeaway: "Slow down high-stakes choices when tired or rushed.",
      },
      {
        section: "WYSIATI",
        key_idea: "What You See Is All There Is",
        mechanism: "Brain builds coherent stories from incomplete facts without flagging missing data.",
        everyday_takeaway: "Ask: 'What crucial evidence is NOT in front of me right now?'",
      },
      {
        section: "Loss Aversion",
        key_idea: "Losses Loom Larger Than Gains",
        mechanism: "Salience and amygdala threat weighting make losing $50 hurt more than gaining $50.",
        everyday_takeaway: "Reframe scary decisions over a 1-year horizon.",
      },
      {
        section: "Replication Nuance",
        key_idea: "Social Priming Updates",
        mechanism: "Several subtle social-priming studies failed replication; cognitive-load illusions held.",
        everyday_takeaway: "Trust replicated attention/Stroop effects over fragile priming tricks.",
      },
    ],
    related_lesson_slugs: [
      "decision-fatigue-and-the-prefrontal-brake",
      "why-you-replay-embarrassing-moments-at-2am",
      "your-brain-predicts-not-reacts-body-budgeting",
    ],
    quotes: [
      {
        id: "q-kahn-1",
        text: "Nothing in life is as important as you think it is, while you are thinking about it.",
        chapter: "Ch. 37",
        page_or_context: "The Focusing Illusion",
      },
      {
        id: "q-kahn-2",
        text: "System 1 is radically insensitive to both the quality and the quantity of the information.",
        chapter: "Ch. 7",
        page_or_context: "WYSIATI",
      },
    ],
  },
  {
    id: "book-atomic-habits",
    slug: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    year: 2018,
    pillar_focus: "Habit Loops, Environment Design & Striatal Wiring",
    core_thesis:
      "Tiny 1% behavioral adjustments compound dramatically over time because habits are automated basal ganglia shortcuts, not willpower contests. Every habit runs on a four-step loop—Cue, Craving, Response, and Reward—driven by dopamine anticipation rather than final enjoyment. Changing behavior reliably means redesigning environmental friction rather than relying on fragile motivation.",
    cheat_sheet: [
      {
        section: "4-Step Loop",
        key_idea: "Cue → Craving → Response → Reward",
        mechanism: "Dorsal striatum chunks repeated cue-response sequences into autopilot.",
        everyday_takeaway: "Spot the cue before blaming your willpower.",
      },
      {
        section: "Make It Obvious / Invisible",
        key_idea: "Environment Beats Grit",
        mechanism: "Visual cues trigger phasic VTA dopamine craving before conscious choice.",
        everyday_takeaway: "Put distractions in another room; put tools on your desk.",
      },
      {
        section: "2-Minute Rule",
        key_idea: "Lower Activation Energy",
        mechanism: "Starting a tiny version bypasses prefrontal friction.",
        everyday_takeaway: "Scale down to 'open the doc for 2 minutes' on hard days.",
      },
      {
        section: "Identity Loops",
        key_idea: "Small Wins Cast Votes",
        mechanism: "Repeated actions reshape self-referential DMN identity.",
        everyday_takeaway: "Focus on showing up consistently rather than one huge streak.",
      },
    ],
    related_lesson_slugs: [
      "how-cue-routine-reward-wiring-builds-habits",
      "dopamine-is-about-wanting-not-liking",
      "decision-fatigue-and-the-prefrontal-brake",
    ],
    quotes: [
      {
        id: "q-clear-1",
        text: "You do not rise to the level of your goals. You fall to the level of your systems.",
        chapter: "Ch. 1",
        page_or_context: "Systems vs. Goals",
      },
      {
        id: "q-clear-2",
        text: "Every action you take is a vote for the type of person you wish to become.",
        chapter: "Ch. 2",
        page_or_context: "Identity-Based Habits",
      },
    ],
  },
];

export const SEED_CROSS_BOOK_BRIDGES: CrossBookBridge[] = [
  {
    id: "bridge-sapolsky-kahneman",
    book_a_slug: "behave",
    book_b_slug: "thinking-fast-and-slow",
    question:
      "How does Sapolsky's chronic cortisol impairing the prefrontal cortex explain why Kahneman's System 2 shuts down under stress?",
    synthesis:
      "Kahneman showed that System 2 requires effortful attention and defaults to fast System 1 biases when overloaded. Sapolsky supplies the biology: sustained glucocorticoids and norepinephrine physically weaken dorsolateral PFC inhibition while amplifying amygdala salience—making fast, defensive System 1 shortcuts inevitable under chronic stress.",
    linked_lesson_slugs: [
      "decision-fatigue-and-the-prefrontal-brake",
      "neuroplasticity-under-pressure-chronic-stress-amygdala",
    ],
  },
  {
    id: "bridge-ekman-clear",
    book_a_slug: "emotions-revealed",
    book_b_slug: "atomic-habits",
    question:
      "How does Ekman's Emotional Refractory Period hijack Clear's habit cue-response loop?",
    synthesis:
      "When an emotional trigger fires, Ekman's refractory period narrows perception and raises discomfort. That unpleasant affect becomes the exact internal 'Cue' in Clear's habit loop—driving automatic coping routines (doomscrolling, snacking, snapping) unless you insert a 20-minute cooldown or swap the routine.",
    linked_lesson_slugs: [
      "the-emotional-refractory-period-when-angry",
      "how-cue-routine-reward-wiring-builds-habits",
    ],
  },
  {
    id: "bridge-kahneman-ekman",
    book_a_slug: "thinking-fast-and-slow",
    book_b_slug: "emotions-revealed",
    question:
      "Why do Kahneman's System 1 snap judgments and Ekman's facial-expression heuristics both mislead us without context?",
    synthesis:
      "System 1 jumps to instant conclusions from limited cues (WYSIATI). When we see a stiff smile or a 0.2s frown, System 1 invents a story ('they're lying!')—forgetting that facial expressions only show emotional tension and require situational context to decode accurately.",
    linked_lesson_slugs: [
      "half-second-leaks-what-microexpressions-actually-reveal",
      "polite-smiles-vs-real-joy-duchenne-signal",
    ],
  },
  {
    id: "bridge-sapolsky-clear",
    book_a_slug: "behave",
    book_b_slug: "atomic-habits",
    question:
      "How does Sapolsky's dopamine reward-prediction-error explain Clear's 'Craving' stage?",
    synthesis:
      "Dopamine peaks in anticipation of a cue—not during final enjoyment. Clear's 'Make It Obvious' rule works because removing visual cues prevents VTA dopamine from firing the craving spike in the first place.",
    linked_lesson_slugs: [
      "dopamine-is-about-wanting-not-liking",
      "how-cue-routine-reward-wiring-builds-habits",
    ],
  },
];

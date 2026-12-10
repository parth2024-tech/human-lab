import type { Lesson } from "@/types/psychology";

export const BEHAVE_FLAGSHIP_LESSONS: Lesson[] = [
  {
    id: "lesson-testosterone-status",
    pillarId: "pillar-behavior-habits",
    slug: "why-testosterone-amplifies-status-not-just-aggression",
    title: "Why Testosterone Amplifies Status, Not Just Aggression",
    curiosityHook:
      "Popular culture blames testosterone for every bar fight. Yet in controlled lab games where generosity earns respect, raising testosterone actually makes people *fairer*—what is this hormone really optimizing for?",
    evidenceTier: "MYTH_CHECK",
    readingMinutes: 6,
    status: "published",
    createdAt: "2026-01-18T09:00:00.000Z",
    storyStage: {
      scene:
        "You and a stranger are splitting $100 in a negotiation game. If you offer a fair 50/50 split, you look reasonable and keep the deal. If you offer a greedy 85/15 split, the stranger can reject it and leave you both with nothing. Before the round, half the players unknowingly received a dose of testosterone.",
      question:
        "How do participants who received testosterone behave when making the offer?",
      options: [
        {
          id: "opt-1",
          label: "They make much greedier, more aggressive offers to dominate the other player.",
          isCorrect: false,
          feedback:
            "That's the pop-science myth. In Eisenegger et al. (2010), testosterone actually led to *fairer*, more generous offers when fairness protected status.",
        },
        {
          id: "opt-2",
          label: "They make *fairer* offers—because in that game, fairness is how you protect status and avoid humiliating rejection.",
          isCorrect: true,
          feedback:
            "Exactly. Testosterone does not invent aggression out of thin air; it lowers the threshold for whatever behavior defends or elevates social status in that context.",
        },
        {
          id: "opt-3",
          label: "Only the participants who knew they took testosterone acted differently.",
          isCorrect: false,
          feedback:
            "Interestingly, participants who *believed* they got testosterone (even on placebo) acted greedier—revealing how folk beliefs distort behavior—while actual testosterone increased fair offers.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "The Status-Defense Hypothesis (Not Blind Rage)",
        summary:
          "Testosterone is a status-sensitive amplifier, not an aggression switch. When your environment rewards dominance with status, testosterone nudges toward confrontation; when your culture rewards fairness, competence, or generosity with prestige, testosterone amplifies pro-social status-seeking.",
        keyShift:
          "Stop asking 'does this hormone cause violence?' Ask 'what behavior earns status in this room?'—because that is what testosterone amplifies.",
      },
      biologicalTrigger: {
        title: "HPG Axis & Amygdala-OFC Threat Coupling",
        summary:
          "Testosterone crosses the blood-brain barrier and binds to androgen receptors in the amygdala and hypothalamus, sharpening vigilance for status-threatening cues while reducing orbitofrontal cortex (OFC) braking on competitive impulses.",
        circuit: "HPG Axis → Amygdala (Status Vigilance) ↔ Orbitofrontal Cortex",
        neurotransmitters: ["TESTOSTERONE", "DOPAMINE", "VASOPRESSIN"],
        latency: "+100ms neural reactivity / +15m–hours hormonal priming",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Basolateral & medial amygdala increasing sensitivity to social-threat faces",
          "Orbitofrontal cortex (OFC) reducing top-down restraint during status challenges",
          "Mesolimbic VTA-striatum amplifying reward value of status wins",
        ],
        neurochemistry: [
          {
            name: "Testosterone",
            role: "Permissive neuromodulator: lowers firing threshold of pre-existing status-defense circuits rather than creating new urges.",
          },
          {
            name: "Cortisol (Interaction)",
            role: "Dual-hormone hypothesis: high testosterone drives status-seeking most strongly when baseline cortisol is low.",
          },
        ],
        evolutionaryPurpose:
          "In social primates, climbing or defending rank requires metabolic energy and risk tolerance during competitive windows—not pointless fighting.",
      },
      everydayMirrors: {
        relationships:
          "Defensiveness during a minor disagreement isn't always about the dishes—it can be a status-threat reflex ('I feel disrespected').",
        collegeOrWork:
          "In healthy engineering or academic teams, status comes from solving hard problems and mentoring—competitive drive channels into excellence rather than hostility.",
        socialSituations:
          "Watch how folk beliefs ('I'm wired to be aggressive') can become self-fulfilling excuses, as seen in Eisenegger's placebo-belief effect.",
      },
      labEvidence: {
        confidence: "MYTH_CHECK",
        confidenceSummary:
          "Debunks the 'testosterone = blind aggression' myth. Controlled human administration studies show status-contingent fairness and vigilance rather than indiscriminate hostility.",
        studies: [
          {
            citation: "Eisenegger et al., Nature (2010)",
            finding:
              "Sublingual testosterone increased fair offers in the Ultimatum Game to secure social status, whereas participants who merely *believed* they received testosterone made greedier offers.",
            year: 2010,
          },
          {
            citation: "Mehta & Josephs, Hormones and Behavior (2010)",
            finding:
              "Demonstrated the dual-hormone interaction: testosterone predicts dominance behaviors primarily when cortisol is low.",
            year: 2010,
          },
        ],
      },
    },
    causal_timeline: [
      {
        horizon: "1 Second",
        system: "Amygdala & OFC",
        mechanism:
          "A status-challenge cue (a dismissive glance or unfair split) triggers fast amygdala firing; OFC braking softens.",
      },
      {
        horizon: "Minutes",
        system: "HPG Axis & Striatum",
        mechanism:
          "Competitive wins or threats trigger rapid transient testosterone shifts that reinforce approach motivation.",
      },
      {
        horizon: "Hours–Days",
        system: "Androgen Receptor Transcription",
        mechanism:
          "Testosterone alters gene expression in hypothalamic and limbic neurons, shifting baseline reactivity to future status cues.",
      },
      {
        horizon: "Months–Years",
        system: "Cultural & Social Reinforcement",
        mechanism:
          "What your peer group rewards—aggression vs. generosity—wires which specific habits get amplified by status hormones.",
      },
      {
        horizon: "Evolutionary",
        system: "Primate Social Rank Selection",
        mechanism:
          "Selection favored flexible status-calibration over constant fighting, which wastes calories and risks lethal injury.",
      },
    ],
    scenarios: [
      {
        id: "sc-test-1",
        dilemma:
          "A friend says, 'Men with high testosterone are biologically doomed to be aggressive.' How does the Ultimatum Game evidence reframe this?",
        options: [
          {
            id: "a",
            text: "Testosterone amplifies whatever behavior earns or protects status in that social context—including fairness and generosity.",
            isCorrect: true,
            explanation:
              "Correct. Biology sets sensitivity to status, while culture and context define what counts as high-status behavior.",
          },
          {
            id: "b",
            text: "Testosterone has zero effect on social decision-making.",
            isCorrect: false,
            explanation:
              "It does shift social decision-making, just toward status protection rather than blind aggression.",
          },
        ],
      },
      {
        id: "sc-test-2",
        dilemma:
          "Why did placebo-believers in Eisenegger's study act greedier than people who actually got testosterone?",
        options: [
          {
            id: "a",
            text: "Cultural myths about testosterone gave them a psychological license to act selfishly.",
            isCorrect: true,
            explanation:
              "Yes. Expectations and folk theories can drive antisocial behavior more strongly than the hormone itself.",
          },
          {
            id: "b",
            text: "Placebo pills chemically spike adrenaline.",
            isCorrect: false,
            explanation:
              "The effect was driven by belief and social expectation.",
          },
        ],
      },
      {
        id: "sc-test-3",
        dilemma:
          "In a team where status is earned by shipping reliable code and helping juniors, what does status-drive look like?",
        options: [
          {
            id: "a",
            text: "Pro-social mastery, reliability, and mentoring.",
            isCorrect: true,
            explanation:
              "Spot on. When prestige comes from competence and generosity, status hormones fuel collaboration.",
          },
          {
            id: "b",
            text: "Sabotaging teammates' pull requests.",
            isCorrect: false,
            explanation:
              "That would destroy status in a healthy engineering culture.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-oxytocin-us-vs-them",
    pillarId: "pillar-social-bonds",
    slug: "the-dark-side-of-oxytocin-us-vs-them",
    title: 'The Dark Side of Oxytocin: Why Bonding Creates "Us vs. Them"',
    curiosityHook:
      "Oxytocin is nicknamed the 'cuddle hormone.' So why did giving people oxytocin in a lab make them *more* willing to lie or act defensively against outsiders?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 6,
    status: "published",
    createdAt: "2026-01-19T09:00:00.000Z",
    storyStage: {
      scene:
        "You're at a stadium or in a heated departmental rivalry. Inside your group, people are warm, generous, and looking out for one another. Yet the moment an opposing group appears, that same tight-knit loyalty turns into sharp suspicion and zero-sum defense.",
      question:
        "What does oxytocin actually do when an 'in-group' faces a perceived 'out-group'?",
      options: [
        {
          id: "opt-1",
          label: "It creates universal love and makes people equally warm toward strangers and rivals.",
          isCorrect: false,
          feedback:
            "That's the pop-psych misconception. De Dreu et al. showed oxytocin's prosocial effects are sharply parochial—focused on the in-group.",
        },
        {
          id: "opt-2",
          label: "It deepens trust and cooperation *within* your circle while heightening defensive vigilance toward outsiders.",
          isCorrect: true,
          feedback:
            "Precisely. Oxytocin is a tribal boundary-sharpener: it boosts in-group favoritism and defensive aggression when your group feels threatened.",
        },
        {
          id: "opt-3",
          label: "It shuts down all amygdala activity regardless of context.",
          isCorrect: false,
          feedback:
            "Oxytocin calms amygdala threat toward safe in-group members, not toward perceived out-group threats.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Parochial Altruism: Love for Us, Guardedness for Them",
        summary:
          "Humans didn't evolve bonding chemistry in a vacuum—we evolved in small bands competing for scarce resources. Oxytocin increases empathy, generosity, and synchrony toward those categorized as 'Us,' while amplifying ethnocentrism and preemptive defense toward 'Them.'",
        keyShift:
          "In-group warmth and out-group suspicion are often two sides of the same neurochemical coin. The solution isn't less bonding—it's expanding who counts as 'Us.'",
      },
      biologicalTrigger: {
        title: "Hypothalamic Oxytocin & Social Salience Gating",
        summary:
          "Synthesized in the paraventricular nucleus (PVN) of the hypothalamus, oxytocin modulates the amygdala, nucleus accumbens, and mPFC—increasing the salience of social cues and rewarding in-group synchrony.",
        circuit: "Hypothalamus (PVN) → Amygdala / Nucleus Accumbens ↔ mPFC",
        neurotransmitters: ["OXYTOCIN", "DOPAMINE", "VASOPRESSIN"],
        latency: "+1s social categorization / +20m intranasal or bonding surge",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Hypothalamic PVN releasing oxytocin into limbic and reward hubs",
          "Medial PFC categorizing faces and accents into 'in-group' vs. 'out-group' in ~150ms",
          "Amygdala threat gating calibrated by group membership",
        ],
        neurochemistry: [
          {
            name: "Oxytocin",
            role: "Amplifies social salience and in-group trust; increases defensive protection of group members.",
          },
          {
            name: "Vasopressin",
            role: "Works alongside oxytocin to support pair-bond and territory defense.",
          },
        ],
        evolutionaryPurpose:
          "Cooperating fiercely with your band while staying wary of rival bands improved group survival—producing parochial altruism.",
      },
      everydayMirrors: {
        relationships:
          "Feeling fiercely protective of your partner or family—yet instantly prickly toward anyone who criticizes them.",
        collegeOrWork:
          "Cross-team friction between 'Engineering' and 'Sales' where both teams are deeply loyal internally while stereotyping the other.",
        socialSituations:
          "Online echo chambers: shared outrage bonds insiders together while dehumanizing outsiders.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Replicated across economic games, implicit association tests, and cross-cultural behavioral neuroendocrinology.",
        studies: [
          {
            citation: "De Dreu et al., Science (2010)",
            finding:
              "Intranasal oxytocin drove in-group trust and cooperation *and* defensive aggression toward competing out-groups in financial games.",
            year: 2010,
          },
          {
            citation: "De Dreu et al., PNAS (2011)",
            finding:
              "Oxytocin promoted ethnocentric favoritism—boosting positive evaluations of in-group members over out-group members.",
            year: 2011,
          },
        ],
      },
    },
    causal_timeline: [
      {
        horizon: "1 Second",
        system: "Fusiform & mPFC Categorization",
        mechanism:
          "Within ~150ms of seeing a face or hearing an accent, cortical networks tag 'Us' vs. 'Them.'",
      },
      {
        horizon: "Minutes",
        system: "Hypothalamus & Amygdala",
        mechanism:
          "Oxytocin boosts reward firing for in-group allies while priming defensive vigilance if an out-group threat is cued.",
      },
      {
        horizon: "Hours–Days",
        system: "Group Synchrony & Shared Rituals",
        mechanism:
          "Shared meals, chants, or crisis teamwork sustain elevated oxytocinergic tone within the circle.",
      },
      {
        horizon: "Months–Years",
        system: "Cultural Identity & Recategorization",
        mechanism:
          "Repeated cooperative contact across groups rewires mPFC boundaries—turning former 'Them' into 'Us.'",
      },
      {
        horizon: "Evolutionary",
        system: "Parochial Altruism Selection",
        mechanism:
          "Bands that combined internal generosity with external vigilance out-survived uncoordinated groups.",
      },
    ],
    scenarios: [
      {
        id: "sc-oxy-1",
        dilemma:
          "Two departments at work are locked in a turf war, even though both teams are full of warm, decent people internally. Why?",
        options: [
          {
            id: "a",
            text: "Parochial bonding: strong internal loyalty can coexist with—and even amplify—defensive bias against perceived outsiders.",
            isCorrect: true,
            explanation:
              "Correct. De Dreu's work shows bonding chemistry sharpens group boundaries unless shared superordinate goals bridge them.",
          },
          {
            id: "b",
            text: "They must be low on oxytocin.",
            isCorrect: false,
            explanation:
              "High in-group oxytocin can actually intensify out-group defensiveness.",
          },
        ],
      },
      {
        id: "sc-oxy-2",
        dilemma:
          "What is the most effective neuro-social way to reduce 'Us vs. Them' friction between two rival groups?",
        options: [
          {
            id: "a",
            text: "Create a shared goal that requires both groups to cooperate as one larger 'Us.'",
            isCorrect: true,
            explanation:
              "Yes. Recategorization (Sherif's Robbers Cave & modern mPFC work) redirects bonding chemistry across the boundary.",
          },
          {
            id: "b",
            text: "Force both groups to debate who is more moral.",
            isCorrect: false,
            explanation:
              "Moralized debate hardens group boundaries and increases defensive threat.",
          },
        ],
      },
      {
        id: "sc-oxy-3",
        dilemma:
          "Does oxytocin cause unprovoked, sadistic aggression toward strangers?",
        options: [
          {
            id: "a",
            text: "No—its out-group effect is primarily *defensive* protection of the in-group when threat or competition is salient.",
            isCorrect: true,
            explanation:
              "Accurate. De Dreu et al. found defensive, protective bias rather than gratuitous cruelty.",
          },
          {
            id: "b",
            text: "Yes, it turns everyone into a predator.",
            isCorrect: false,
            explanation:
              "False. Context and perceived threat to the in-group govern the response.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-moral-disgust",
    pillarId: "pillar-emotional-brain",
    slug: "moral-disgust-rotten-food-and-social-violations",
    title: "Moral Disgust: Why the Brain Treats Social Violations Like Rotten Food",
    curiosityHook:
      "Why do we say a cruel betrayal 'leaves a bad taste in my mouth' or makes us 'sick to our stomach'—and why does your upper lip literally curl?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-01-20T09:00:00.000Z",
    storyStage: {
      scene:
        "You watch someone deliberately humiliate a vulnerable person or cheat an elderly neighbor out of their savings. Nobody put anything spoiled near your nose—yet your stomach knots, your nostrils flare slightly, and the corners of your upper lip pull upward.",
      question:
        "Why does an abstract moral violation trigger the same facial muscle and brain region as biting into moldy bread?",
      options: [
        {
          id: "opt-1",
          label: "It's just a theatrical habit learned from movies.",
          isCorrect: false,
          feedback:
            "Electromyography (EMG) and fMRI show the exact same levator labii muscle and anterior insula firing involuntarily.",
        },
        {
          id: "opt-2",
          label: "Evolution is a tinkerer—moral disgust piggybacked onto the ancient gustatory (taste) disgust circuit in the anterior insula.",
          isCorrect: true,
          feedback:
            "Exactly. Chapman et al. (2009) showed that bitter tastes, infectious images, and unfair moral offers all activate the same levator labii muscle and anterior insula.",
        },
        {
          id: "opt-3",
          label: "Moral anger is processed exclusively in the visual cortex.",
          isCorrect: false,
          feedback:
            "Visceral moral disgust recruits the anterior insula, an evolutionary hub for gustatory and interoceptive rejection.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Biological Exaptation: From Pathogen Avoidance to Moral Guardrail",
        summary:
          "Evolution rarely builds brand-new organs from scratch; it repurposes existing ones. Millions of years before humans had laws, the brain had a fast circuit for spitting out toxins. When humans formed complex moral societies, that exact 'expel the contaminant' circuit was co-opted for betrayal and cruelty.",
        keyShift:
          "Disgust is powerful for protecting moral boundaries—but because it treats people like 'contaminants,' unchecked moral disgust is also the fuel behind dehumanization.",
      },
      biologicalTrigger: {
        title: "Anterior Insula & Levator Labii Convergence",
        summary:
          "Whether tasting bitter quinine or receiving an outrageously unfair Ultimatum Game offer, the anterior insula activates and sends motor signals to the levator labii superioris (the nose-wrinkling, upper-lip-raising muscle).",
        circuit: "Anterior Insula ↔ Amygdala / vmPFC → Facial Motor Nucleus",
        neurotransmitters: ["GLUTAMATE", "SEROTONIN (GUT-BRAIN)", "NOREPINEPHRINE"],
        latency: "+250ms–600ms insula & micro-expression onset",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Anterior Insula — primary gustatory cortex and visceral interoception hub",
          "Levator labii superioris — involuntary facial expression sealing nostrils against toxins",
          "Ventromedial PFC — weighing utilitarian harm vs. visceral revulsion",
        ],
        neurochemistry: [
          {
            name: "Visceral Autonomic Signaling",
            role: "Triggers mild nausea and gastric dysrhythmia via vagal-insular feedback.",
          },
        ],
        evolutionaryPurpose:
          "Repurposing pathogen-rejection circuitry gave early humans an immediate, non-negotiable gut signal against cheaters and norm-breakers.",
      },
      everydayMirrors: {
        relationships:
          "When betrayal happens, people often report feeling physically nauseated—your insula is literally running a toxin-rejection program.",
        collegeOrWork:
          "Using 'dirty' or 'toxic' metaphors for unethical office politics reflects how literally the brain maps morality onto hygiene.",
        socialSituations:
          "Political rhetoric that compares out-groups to 'disease' or 'parasites' hijacks the anterior insula to bypass empathy.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Supported by facial EMG, fMRI neuroimaging, and behavioral moral-judgment experiments.",
        studies: [
          {
            citation: "Chapman et al., Science (2009)",
            finding:
              "Demonstrated identical levator labii facial muscle activation across bitter tastes, pathogen photos, and unfair moral treatment.",
            year: 2009,
          },
          {
            citation: "Sanfey et al., Science (2003)",
            finding:
              "Showed anterior insula activation predicted rejection of unfair financial offers even at personal cost.",
            year: 2003,
          },
        ],
      },
    },
    causal_timeline: [
      {
        horizon: "1 Second",
        system: "Anterior Insula & Levator Labii",
        mechanism:
          "Witnessing a blatant betrayal triggers insula firing and a subtle upper-lip curl in under half a second.",
      },
      {
        horizon: "Minutes",
        system: "Gut-Brain Vagal Loop",
        mechanism:
          "Visceral nausea and gastric tension reinforce the urge to distance yourself from the violator.",
      },
      {
        horizon: "Hours–Days",
        system: "Moral Judgment & Avoidance",
        mechanism:
          "Elevated disgust lingers, hardening moral condemnation and reducing willingness to reconcile.",
      },
      {
        horizon: "Months–Years",
        system: "Cultural Purity Norms",
        mechanism:
          "Upbringing and culture teach the insula *which* social behaviors feel 'clean' vs. 'contaminated.'",
      },
      {
        horizon: "Evolutionary",
        system: "Exaptation of Toxin Rejection",
        mechanism:
          "Evolution repurposed ancient taste-rejection hardware to police social fairness without building a new cortex.",
      },
    ],
    scenarios: [
      {
        id: "sc-dis-1",
        dilemma:
          "Notice that a news headline uses words like 'infestation' or 'rot' to describe a human group. What neural circuit is that language targeting?",
        options: [
          {
            id: "a",
            text: "The anterior insula's pathogen-disgust circuit, to suppress normal empathy.",
            isCorrect: true,
            explanation:
              "Correct. Metaphors of contamination recruit physical disgust to make moral exclusion feel like self-protection.",
          },
          {
            id: "b",
            text: "The cerebellum's balance system.",
            isCorrect: false,
            explanation:
              "Pathogen and moral disgust converge in the anterior insula.",
          },
        ],
      },
      {
        id: "sc-dis-2",
        dilemma:
          "In Chapman et al. (2009), what unified bitter drinks, rotten smells, and unfair treatment?",
        options: [
          {
            id: "a",
            text: "All three activated the levator labii muscle and anterior insula.",
            isCorrect: true,
            explanation:
              "Yes. That physiological overlap is direct evidence of neural recycling.",
          },
          {
            id: "b",
            text: "Participants smiled in all three conditions.",
            isCorrect: false,
            explanation:
              "They showed the classic disgust nose-wrinkle / upper-lip raise.",
          },
        ],
      },
      {
        id: "sc-dis-3",
        dilemma:
          "Why is it useful to recognize when your moral judgment is driven purely by visceral disgust?",
        options: [
          {
            id: "a",
            text: "Disgust feels absolute and binary ('pure vs. tainted'), so noticing it lets your PFC check whether real harm actually occurred.",
            isCorrect: true,
            explanation:
              "Spot on. Separating visceral revulsion from actual harm prevents false moralizing.",
          },
          {
            id: "b",
            text: "Because disgust is always legally infallible.",
            isCorrect: false,
            explanation:
              "Disgust can be triggered by harmless unfamiliarity just as easily as real cruelty.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-decision-fatigue",
    pillarId: "pillar-neural-engine",
    slug: "decision-fatigue-and-the-prefrontal-brake",
    title: "Decision Fatigue & The Prefrontal Brake",
    curiosityHook:
      "You ate clean and stayed focused all day—so why does your self-control collapse at 9 PM after a marathon of tiny decisions?",
    evidenceTier: "ACTIVE_DEBATE",
    readingMinutes: 6,
    status: "published",
    createdAt: "2026-01-21T09:00:00.000Z",
    storyStage: {
      scene:
        "It's 8:45 PM after six hours of back-to-back choices, trade-offs, and polite restraint. Someone leaves a box of cookies on the counter, or an irritating email lands in your inbox. Suddenly, the calm 'filter' that kept you composed all afternoon feels paper-thin.",
      question:
        "What is the best scientific picture of why sustained cognitive control gets harder as the day wears on?",
      options: [
        {
          id: "opt-1",
          label: "Your brain literally runs out of blood sugar like an empty gas tank.",
          isCorrect: false,
          feedback:
            "Early 'glucose tank' models of ego depletion failed large replications. The brain's total glucose consumption barely budges during hard thinking.",
        },
        {
          id: "opt-2",
          label: "Sustained prefrontal inhibition carries real computational and metabolic opportunity costs—shifting motivation toward easier, reward-seeking defaults.",
          isCorrect: true,
          feedback:
            "Precisely. Modern neuroscience (and Wiehler et al., 2022) points to local prefrontal glutamate accumulation and motivational cost-benefit shifts rather than a literal 'empty willpower tank.'",
        },
        {
          id: "opt-3",
          label: "The prefrontal cortex shuts off completely after 5 PM.",
          isCorrect: false,
          feedback:
            "It doesn't shut off—high motivation or stakes can still recruit it, though at higher perceived effort.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Opportunity Cost & Motivational Shift (Beyond Simple Ego Depletion)",
        summary:
          "Doing the harder thing—inhibiting an impulse, weighing nuance, staying patient—is the prefrontal cortex's specialty. Classic 'ego depletion' claimed willpower was a finite fuel tank; large-scale replications showed that effect was overstated. Yet real cognitive fatigue *does* exist: prolonged executive control raises the brain's perceived effort cost and tilts choices toward low-effort, immediate rewards.",
        keyShift:
          "Don't rely on late-night willpower to fight your environment. Automate good defaults early when prefrontal control is cheap, and remove friction before fatigue hits.",
      },
      biologicalTrigger: {
        title: "Lateral PFC Glutamate & Executive Braking",
        summary:
          "The dorsolateral and ventrolateral prefrontal cortex (dlPFC / vlPFC) act as a brake on limbic and striatal impulses. Recent magnetic resonance spectroscopy (Wiehler et al., 2022) found that hours of intense cognitive work increase glutamate buildup in the lateral PFC, making further effortful control feel aversive.",
        circuit: "Dorsolateral PFC → Striatum / Amygdala (Top-Down Inhibition)",
        neurotransmitters: ["GLUTAMATE (LOCAL ACCUMULATION)", "DOPAMINE", "GABA"],
        latency: "+300ms executive override / Hours of cumulative load",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Dorsolateral PFC maintaining abstract rules and long-term goals",
          "Anterior cingulate cortex (ACC) computing the expected value of effortful control",
          "Mesolimbic striatum favoring immediate rewards when executive gating weakens",
        ],
        neurochemistry: [
          {
            name: "Glutamate (Lateral PFC)",
            role: "Accumulates in lateral PFC synapses during prolonged cognitive exertion, signaling need for rest.",
          },
          {
            name: "Dopamine",
            role: "Signals whether exerting executive effort is 'worth it' given current motivation.",
          },
        ],
        evolutionaryPurpose:
          "Making sustained executive effort feel increasingly costly prevents neural excitotoxicity and forces rest/recovery.",
      },
      everydayMirrors: {
        relationships:
          "Having a sensitive relationship talk at 10 PM after an exhausting workday often goes worse than having it on a Saturday morning.",
        collegeOrWork:
          "Making high-stakes architectural or career decisions at the end of a 10-hour meeting marathon invites shortcuts.",
        socialSituations:
          "Scrolling or impulse-snacking late at night isn't moral weakness—it's lowered prefrontal gating.",
      },
      labEvidence: {
        confidence: "ACTIVE_DEBATE",
        confidenceSummary:
          "Classic 'ego depletion' (Baumeister) failed a 2,141-participant Registered Replication Report (Hagger et al., 2016). However, newer neuro-metabolic work (Wiehler et al., 2022) shows genuine lateral PFC glutamate accumulation during 6+ hours of intense cognitive work.",
        studies: [
          {
            citation: "Hagger et al., Perspectives on Psychological Science (2016)",
            finding:
              "Multi-lab Registered Replication Report found classic short-task ego-depletion effects were near zero.",
            year: 2016,
          },
          {
            citation: "Wiehler et al., Current Biology (2022)",
            finding:
              "6+ hours of demanding cognitive tasks elevated glutamate in lateral PFC and shifted choices toward low-effort, immediate rewards.",
            year: 2022,
          },
        ],
      },
    },
    causal_timeline: [
      {
        horizon: "1 Second",
        system: "dlPFC vs. Ventral Striatum",
        mechanism:
          "An impulse fires in the striatum; dlPFC has ~300ms to apply an inhibitory brake.",
      },
      {
        horizon: "Minutes",
        system: "ACC Effort Valuation",
        mechanism:
          "Anterior cingulate weighs whether resisting the impulse is worth the subjective effort.",
      },
      {
        horizon: "Hours–Days",
        system: "Lateral PFC Glutamate Buildup",
        mechanism:
          "Sustained cognitive work accumulates local glutamate in lateral PFC; sleep clears it.",
      },
      {
        horizon: "Months–Years",
        system: "Habit & Environment Design",
        mechanism:
          "Pre-committing defaults reduces daily decision load so the PFC stays fresh for what matters.",
      },
      {
        horizon: "Evolutionary",
        system: "Metabolic & Synaptic Preservation",
        mechanism:
          "Effort aversion evolved to protect high-cost cortical circuits from runaway metabolic strain.",
      },
    ],
    scenarios: [
      {
        id: "sc-df-1",
        dilemma:
          "You need to have a calm, nuanced conversation about finances with your partner. It's 10:30 PM after a brutal workday. What should you do?",
        options: [
          {
            id: "a",
            text: "Schedule it for tomorrow morning when prefrontal inhibition and patience are restored.",
            isCorrect: true,
            explanation:
              "Correct. Respecting lateral PFC fatigue prevents avoidable defensive escalations.",
          },
          {
            id: "b",
            text: "Push through now and drink a sugary soda to 'refill willpower.'",
            isCorrect: false,
            explanation:
              "The simple glucose-tank theory of willpower has not held up in large replications.",
          },
        ],
      },
      {
        id: "sc-df-2",
        dilemma:
          "Why is the 'ego depletion' story marked as Nuanced / Active Debate here?",
        options: [
          {
            id: "a",
            text: "Short 5-minute willpower tasks failed replication (Hagger 2016), while multi-hour cognitive fatigue shows real lateral PFC glutamate shifts (Wiehler 2022).",
            isCorrect: true,
            explanation:
              "Yes. Distinguishing pop-psych 'empty fuel tank' myths from genuine prolonged neuro-metabolic fatigue is key.",
          },
          {
            id: "b",
            text: "Because psychologists don't believe the prefrontal cortex exists.",
            isCorrect: false,
            explanation:
              "The debate is about mechanism and timescale, not the existence of executive control.",
          },
        ],
      },
      {
        id: "sc-df-3",
        dilemma:
          "What is the smartest way to protect evening self-control?",
        options: [
          {
            id: "a",
            text: "Design your environment earlier in the day so good choices are the low-effort default.",
            isCorrect: true,
            explanation:
              "Spot on. Removing temptation cues beats relying on fatigued evening inhibition.",
          },
          {
            id: "b",
            text: "Make 50 extra micro-decisions at 8 PM to 'build stamina.'",
            isCorrect: false,
            explanation:
              "Adding unnecessary decisions only increases cognitive load.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-hierarchy-chronic-stress",
    pillarId: "pillar-mind-body-loop",
    slug: "how-social-hierarchy-and-chronic-stress-reshape-the-body",
    title: "How Social Hierarchy & Chronic Stress Reshape the Body",
    curiosityHook:
      "Our stress response evolved to save us from a 3-minute lion chase—so why does sitting in a low-control, high-pressure job for years quietly wear down your heart and immune system?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 6,
    status: "published",
    createdAt: "2026-01-22T09:00:00.000Z",
    storyStage: {
      scene:
        "You have zero control over your schedule, unpredictable deadlines keep dropping on you, and there's no clear outlet for frustration. Nobody is chasing you with claws—yet your blood pressure creeps up, your sleep turns shallow, and you catch every cold going around.",
      question:
        "In Robert Sapolsky's decades of studying wild baboons (and parallel human workplace studies), what predicted chronic glucocorticoid (stress hormone) damage most strongly?",
      options: [
        {
          id: "opt-1",
          label: "Working hard physically, regardless of social control.",
          isCorrect: false,
          feedback:
            "Physical exertion with recovery is healthy. It is *psychological* lack of control, unpredictability, and lack of social outlets that keeps glucocorticoids elevated.",
        },
        {
          id: "opt-2",
          label: "Low social rank combined with low predictability, low control, and few affiliative outlets.",
          isCorrect: true,
          feedback:
            "Exactly. In both wild baboons and the Whitehall II human civil-service studies, low control and chronic subordination predicted higher baseline cortisol, hypertension, and immune suppression.",
        },
        {
          id: "opt-3",
          label: "High-ranking leaders always have the worst stress damage.",
          isCorrect: false,
          feedback:
            "In stable hierarchies, top-ranking individuals often have *lower* baseline cortisol—unless the hierarchy itself is unstable and under constant coup threat.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Acute Survival Genius vs. Chronic Psychological Misuse",
        summary:
          "Your stress response is brilliant for a 90-second physical emergency: it dumps glucose into blood, raises blood pressure, and pauses long-term tissue repair. Turn that exact same system on for months because of status insecurity, chronic debt, or a powerless workplace, and the protective response becomes the disease.",
        keyShift:
          "The stressor isn't just 'workload'—it's workload stripped of control, predictability, and social buffering.",
      },
      biologicalTrigger: {
        title: "Sustained HPA Axis & Glucocorticoid Wear (Allostatic Load)",
        summary:
          "Chronic psychosocial threat keeps the Hypothalamic-Pituitary-Adrenal (HPA) axis dripping cortisol (glucocorticoids). Over months, sustained cortisol elevates blood pressure, promotes visceral fat storage, and suppresses immune surveillance.",
        circuit: "Amygdala → Hypothalamus (CRH) → Pituitary (ACTH) → Adrenal Cortex",
        neurotransmitters: ["CORTISOL (GLUCOCORTICOIDS)", "CRH", "NOREPINEPHRINE"],
        latency: "+15m hormonal peak / Months–Years allostatic load",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Chronic HPA axis activation overriding negative-feedback cortisol receptors",
          "Sympathetic cardiovascular tone keeping arterial walls stiff",
          "Social grooming / affiliation buffering HPA output via oxytocin and vagal tone",
        ],
        neurochemistry: [
          {
            name: "Cortisol (Glucocorticoids)",
            role: "Essential for acute energy mobilization; toxic to blood vessels, memory, and immunity when chronically elevated.",
          },
        ],
        evolutionaryPurpose:
          "No vertebrate evolved to run the acute stress response continuously for psychological worries about next quarter's rent.",
      },
      everydayMirrors: {
        relationships:
          "A single warm, trustworthy friend or partner measurably blunts your cortisol spike during a hard season.",
        collegeOrWork:
          "High-demand jobs feel energizing when you have autonomy, yet crushing when you have zero say over how work gets done.",
        socialSituations:
          "Feeling perpetually 'on guard' in an unpredictable social environment keeps resting heart rate elevated.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Anchored by Sapolsky's 30+ year Serengeti baboon fieldwork and the landmark Whitehall II human occupational studies.",
        studies: [
          {
            citation: "Sapolsky, Science (2005)",
            finding:
              "Synthesized primate hierarchy research showing subordinate rank, lack of control, and scarce social affiliation drive chronic glucocorticoid elevation.",
            year: 2005,
          },
          {
            citation: "Marmot et al., The Lancet (Whitehall Studies, 1991)",
            finding:
              "Demonstrated a steep social gradient in cardiovascular disease across British civil servants tied to job control and status, even with equal healthcare.",
            year: 1991,
          },
        ],
      },
    },
    causal_timeline: [
      {
        horizon: "1 Second",
        system: "Amygdala & Sympathetic Chain",
        mechanism:
          "An unpredictable status slight or deadline shock triggers immediate norepinephrine release.",
      },
      {
        horizon: "Minutes",
        system: "HPA Axis Peak",
        mechanism:
          "Cortisol rises over 10–15 minutes, mobilizing glucose and suppressing non-urgent digestion and immunity.",
      },
      {
        horizon: "Hours–Days",
        system: "Sleep & Recovery Disruption",
        mechanism:
          "Unresolved psychosocial stress fragments slow-wave sleep, preventing nocturnal cortisol from bottoming out.",
      },
      {
        horizon: "Months–Years",
        system: "Allostatic Load",
        mechanism:
          "Chronic glucocorticoid exposure stiffens blood vessels, impairs insulin sensitivity, and wears down immune defense.",
      },
      {
        horizon: "Evolutionary",
        system: "Mismatch of Acute Threat Hardware",
        mechanism:
          "Our bodies evolved for brief physical crises, not years of symbolic, inescapable social-hierarchy stress.",
      },
    ],
    scenarios: [
      {
        id: "sc-hier-1",
        dilemma:
          "Two people work equally intense 55-hour weeks. Person A chooses their own schedule and projects; Person B is micromanaged with sudden last-minute changes. Who carries higher allostatic load?",
        options: [
          {
            id: "a",
            text: "Person B—lack of control and predictability drive chronic HPA activation far more than effort alone.",
            isCorrect: true,
            explanation:
              "Correct. Autonomy and predictability are among the strongest psychological buffers against stress hormones.",
          },
          {
            id: "b",
            text: "Both experience identical glucocorticoid profiles.",
            isCorrect: false,
            explanation:
              "Psychosocial control dramatically alters the HPA response to the exact same workload.",
          },
        ],
      },
      {
        id: "sc-hier-2",
        dilemma:
          "In Sapolsky's baboon troops, which low-ranking males had surprisingly healthy cortisol profiles?",
        options: [
          {
            id: "a",
            text: "Those who had strong affiliative bonds (grooming partners and social allies).",
            isCorrect: true,
            explanation:
              "Yes. Social affiliation is one of nature's strongest buffers against rank-related stress.",
          },
          {
            id: "b",
            text: "Those who isolated themselves completely from the troop.",
            isCorrect: false,
            explanation:
              "Social isolation amplified glucocorticoid elevation.",
          },
        ],
      },
      {
        id: "sc-hier-3",
        dilemma:
          "Why does chronic stress make you catch colds more easily?",
        options: [
          {
            id: "a",
            text: "Prolonged glucocorticoids suppress immune cell proliferation and antibody responses.",
            isCorrect: true,
            explanation:
              "Spot on. Short-term stress briefly primes immunity, but chronic cortisol suppresses it.",
          },
          {
            id: "b",
            text: "Cortisol directly turns into viruses.",
            isCorrect: false,
            explanation:
              "Cortisol suppresses host immune defenses against existing pathogens.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-neuroplasticity-amygdala",
    pillarId: "pillar-altered-states",
    slug: "neuroplasticity-under-pressure-chronic-stress-amygdala",
    title: "Neuroplasticity Under Pressure: How Chronic Stress Rewires the Amygdala",
    curiosityHook:
      "After months of relentless burnout or trauma, why does your brain start seeing danger everywhere while your memory for everyday details turns foggy?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 6,
    status: "published",
    createdAt: "2026-01-23T09:00:00.000Z",
    storyStage: {
      scene:
        "You've been running on fumes for four months. Lately, a harmless calendar ping makes your chest jolt like an emergency, yet you can't remember what you read three pages ago. It feels like your brain's alarm got louder while its memory got blurrier.",
      question:
        "What physical remodeling actually occurs inside brain circuits under chronic glucocorticoid stress?",
      options: [
        {
          id: "opt-1",
          label: "The entire brain shrinks uniformly.",
          isCorrect: false,
          feedback:
            "Surprisingly, chronic stress remodels different regions in *opposite* directions.",
        },
        {
          id: "opt-2",
          label: "Dendrites in the basolateral amygdala *grow* denser and more excitable, while dendrites in the hippocampus and mPFC *retract*.",
          isCorrect: true,
          feedback:
            "Exactly. Vyas et al. (2002) and Bruce McEwen's lab showed chronic stress literally expands amygdala threat wiring while shrinking hippocampal memory and prefrontal braking branches.",
        },
        {
          id: "opt-3",
          label: "Neurons stop forming any new connections in adulthood.",
          isCorrect: false,
          feedback:
            "Adult neuroplasticity continues—and recovery practices can reverse stress-induced dendritic remodeling.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Asymmetric Remodeling: Louder Alarm, Quieter Brake",
        summary:
          "Neuroplasticity isn't always positive—your brain gets better at whatever state it practices most. Under chronic stress, the brain physically invests in threat detection (hyper-vigilance) at the expense of contextual memory and calm executive regulation.",
        keyShift:
          "Hyper-vigilance and brain fog during burnout aren't character flaws—they are reversible structural adaptations to prolonged stress chemistry.",
      },
      biologicalTrigger: {
        title: "Amygdala Hypertrophy vs. Hippocampal & mPFC Atrophy",
        summary:
          "Prolonged glucocorticoids and excitatory glutamate cause dendritic branching (hypertrophy) in the basolateral amygdala, while triggering dendritic retraction (atrophy) and reduced BDNF in the hippocampus and medial prefrontal cortex.",
        circuit: "Basolateral Amygdala (↑) ↔ Hippocampus (↓) & Medial PFC (↓)",
        neurotransmitters: ["CORTISOL", "GLUTAMATE", "BDNF (REDUCED IN HIPPOCAMPUS)"],
        latency: "Weeks–Months structural remodeling",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Basolateral amygdala dendritic arborization expanding fear-conditioning sensitivity",
          "Hippocampal CA3 pyramidal neurons retracting dendrites, impairing contextual memory",
          "Medial PFC losing spine density, weakening top-down amygdala extinction",
        ],
        neurochemistry: [
          {
            name: "BDNF (Brain-Derived Neurotrophic Factor)",
            role: "Drops in the hippocampus under chronic cortisol, while rising in the amygdala—driving opposite structural growth.",
          },
          {
            name: "Glucocorticoids",
            role: "Cross into neurons and alter gene transcription for synaptic spine maintenance.",
          },
        ],
        evolutionaryPurpose:
          "In a genuinely dangerous habitat, sharpening threat reflexes while deprioritizing relaxed exploration keeps an organism alive—even at high cognitive cost.",
      },
      everydayMirrors: {
        relationships:
          "During burnout, you may misread a partner's neutral expression as irritation because your hypertrophied amygdala is biased toward threat.",
        collegeOrWork:
          "Chronic cramming and sleep loss make facts slide right off your memory while test anxiety spikes.",
        socialSituations:
          "After months of chronic stress, even safe social gatherings can feel weirdly overwhelming until your nervous system gets sustained recovery.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Well-established across rodent cellular neurobiology (Vyas, Chattarji, McEwen) and human structural MRI correlates of chronic stress and PTSD.",
        studies: [
          {
            citation: "Vyas et al., Journal of Neuroscience (2002)",
            finding:
              "Demonstrated that chronic immobilization stress causes dendritic atrophy in hippocampal CA3 neurons but *hypertrophy* in basolateral amygdala neurons.",
            year: 2002,
          },
          {
            citation: "McEwen & Morrison, Neuron (2013)",
            finding:
              "Reviewed how chronic stress shrinks mPFC/hippocampal spines—and how exercise, sleep, and safety restore dendritic complexity.",
            year: 2013,
          },
        ],
      },
    },
    causal_timeline: [
      {
        horizon: "1 Second",
        system: "Amygdala Threat Bias",
        mechanism:
          "An ambiguous notification or tone triggers a rapid startle before the mPFC can contextualize it.",
      },
      {
        horizon: "Minutes",
        system: "Glutamate & Cortisol Surge",
        mechanism:
          "Excitatory signaling floods limbic synapses while hippocampal retrieval temporarily stalls.",
      },
      {
        horizon: "Hours–Days",
        system: "Sleep & BDNF Shift",
        mechanism:
          "Elevated nighttime cortisol suppresses hippocampal BDNF and REM emotional memory processing.",
      },
      {
        horizon: "Months–Years",
        system: "Dendritic Remodeling",
        mechanism:
          "Amygdala branches thicken while hippocampal/mPFC branches retract—reversible with sustained safety, sleep, and aerobic movement.",
      },
      {
        horizon: "Evolutionary",
        system: "Dangerous-World Calibration",
        mechanism:
          "When the environment stays hostile for months, plastic brains recalibrate to prioritize survival reflexes over nuanced memory.",
      },
    ],
    scenarios: [
      {
        id: "sc-np-1",
        dilemma:
          "After six months of severe burnout, you notice you startle easily and forget simple names. What is the accurate biological takeaway?",
        options: [
          {
            id: "a",
            text: "Chronic stress expanded amygdala threat wiring and temporarily pruned hippocampal/mPFC branches—both are plastic and can recover.",
            isCorrect: true,
            explanation:
              "Correct. Understanding that this remodeling is plastic—not permanent brain damage—reduces secondary panic and guides recovery.",
          },
          {
            id: "b",
            text: "Your hippocampus has permanently died.",
            isCorrect: false,
            explanation:
              "Dendritic retraction is reversible when chronic stress abates and sleep/exercise return.",
          },
        ],
      },
      {
        id: "sc-np-2",
        dilemma:
          "Which everyday interventions reliably boost hippocampal BDNF and help reverse stress-induced dendritic retraction?",
        options: [
          {
            id: "a",
            text: "Regular aerobic movement, consistent slow-wave/REM sleep, and safe social connection.",
            isCorrect: true,
            explanation:
              "Yes. Aerobic exercise and restorative sleep are among the strongest physiological drivers of hippocampal BDNF.",
          },
          {
            id: "b",
            text: "Forcing yourself to stay awake longer to catch up on work.",
            isCorrect: false,
            explanation:
              "Sleep deprivation further elevates cortisol and suppresses BDNF.",
          },
        ],
      },
      {
        id: "sc-np-3",
        dilemma:
          "Why does chronic stress hit the amygdala and hippocampus in opposite directions?",
        options: [
          {
            id: "a",
            text: "Differential BDNF and glucocorticoid-receptor signaling expands threat-detection networks while retracting contextual memory hubs.",
            isCorrect: true,
            explanation:
              "Spot on. That asymmetry explains why anxious vigilance and memory fog appear together.",
          },
          {
            id: "b",
            text: "Blood only flows to the amygdala during stress.",
            isCorrect: false,
            explanation:
              "It is driven by neurotrophic (BDNF) and synaptic plasticity mechanisms, not blood starvation.",
          },
        ],
      },
    ],
  },
];

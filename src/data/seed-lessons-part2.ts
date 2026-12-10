import type { Lesson } from "@/types/psychology";

export const FLAGSHIP_LESSONS_PART_2: Lesson[] = [
  {
    id: "lesson-anxious-avoidant-loops",
    pillarId: "pillar-social-bonds",
    slug: "anxious-vs-avoidant-loops-in-relationships",
    title: "Anxious vs. Avoidant Loops in Relationships",
    curiosityHook:
      "Why does one person's need for reassurance make the other person pull away—which then makes the first person pursue even harder?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 6,
    status: "published",
    createdAt: "2026-01-14T09:00:00.000Z",
    storyStage: {
      scene:
        "One partner feels a subtle shift in tone and asks, 'Are we okay? You seem distant.' The other partner feels suddenly cornered, goes quiet, and says, 'I just need space.' That space feels like abandonment to the first partner, who texts three times—causing the second to shut down completely.",
      question:
        "What keeps this pursue–withdraw cycle locked in place?",
      options: [
        {
          id: "opt-1",
          label: "One partner cares too much and the other doesn't care at all.",
          isCorrect: false,
          feedback:
            "Both partners are actually experiencing high attachment distress—they just regulate that distress in opposite directions.",
        },
        {
          id: "opt-2",
          label: "Hyperactivating (protest/pursue) and deactivating (suppress/withdraw) attachment strategies trigger each other's core fears.",
          isCorrect: true,
          feedback:
            "Exactly. The anxious partner's pursuit feels like engulfment or criticism to the avoidant partner, while the avoidant partner's withdrawal confirms the anxious partner's fear of abandonment.",
        },
        {
          id: "opt-3",
          label: "Incompatible personality types that can never communicate.",
          isCorrect: false,
          feedback:
            "Attachment patterns are learned relational strategies—not fixed traits—and can shift toward earned security.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Co-Regulating Threat Through Opposite Strategies",
        summary:
          "Attachment styles are threat-regulation habits formed to keep close bonds safe. Anxious attachment hyperactivates (scanning for distance, seeking immediate reassurance). Avoidant attachment deactivates (suppressing vulnerability, seeking autonomy to lower arousal).",
        keyShift:
          "You aren't fighting each other—you are fighting a feedback loop where one person's safety strategy is the other person's threat trigger.",
      },
      biologicalTrigger: {
        title: "Oxytocin-Amygdala & Cortisol Asymmetry",
        summary:
          "When attachment threat spikes, anxious strategies keep the amygdala and HPA axis elevated until proximity is restored, whereas avoidant strategies engage prefrontal suppression to damp emotional signals—often while internal cortisol remains elevated.",
        circuit: "Amygdala ↔ Medial Prefrontal Cortex ↔ Oxytocinergic Pathways",
        neurotransmitters: ["OXYTOCIN", "CORTISOL", "VASOPRESSIN"],
        latency: "+1s–5s relational cue appraisal",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Hyperactive amygdala & anterior insula vigilance in anxious attachment",
          "Prefrontal top-down emotional suppression in avoidant deactivation",
          "Ventral striatum / oxytocin signaling reinforcing earned security when repair succeeds",
        ],
        neurochemistry: [
          {
            name: "Oxytocin",
            role: "Promotes bonding and calms amygdala reactivity—but only when social context feels safe.",
          },
          {
            name: "Cortisol",
            role: "Often stays elevated in avoidant individuals even when they appear outwardly calm.",
          },
        ],
        evolutionaryPurpose:
          "In unpredictable environments, hyper-vigilance keeps caregivers close, while self-reliant deactivation prevents overwhelm when support is unreliable.",
      },
      everydayMirrors: {
        relationships:
          "Needing an immediate text back to settle your nervous system vs. needing 2 hours alone after a heavy conversation.",
        collegeOrWork:
          "Over-checking a collaborator's tone in Slack vs. going radio-silent when behind on a deadline.",
        socialSituations:
          "Assuming a quiet friend is upset with you vs. feeling suffocated when someone checks in repeatedly.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Adult attachment theory (Hazan & Shaver; Mikulincer & Shaver) is backed by decades of longitudinal, behavioral, and neuroendocrine research.",
        studies: [
          {
            citation: "Mikulincer & Shaver, Attachment in Adulthood (2007)",
            finding:
              "Mapped hyperactivating vs. deactivating affect-regulation strategies across adult romantic dyads.",
            year: 2007,
          },
          {
            citation: "Vrtička et al., PLoS ONE (2008)",
            finding:
              "Showed anxious attachment correlates with heightened amygdala response to social threat cues, while avoidant attachment correlates with blunted reward-circuit response to positive social feedback.",
            year: 2008,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-att-1",
        dilemma:
          "You feel an urge to send a fourth follow-up text because your partner hasn't replied in 40 minutes. What breaks the loop?",
        options: [
          {
            id: "a",
            text: "Name the internal alarm ('my attachment system is spiking'), self-soothe for 20 minutes, and state your need clearly once.",
            isCorrect: true,
            explanation:
              "Correct. Clear, non-blaming bids ('I'd love to catch up tonight when you're free') don't trigger defensive withdrawal.",
          },
          {
            id: "b",
            text: "Send a sarcastic message so they feel the same urgency you feel.",
            isCorrect: false,
            explanation:
              "Protest behavior escalates threat and drives avoidant deactivation deeper.",
          },
        ],
      },
      {
        id: "sc-att-2",
        dilemma:
          "If you tend to shut down during conflict, what helps your partner stay regulated while you take space?",
        options: [
          {
            id: "a",
            text: "Give a specific return time ('I'm overwhelmed and need 30 minutes, then I'm coming back to talk').",
            isCorrect: true,
            explanation:
              "Yes. A time-bounded pause satisfies your need to decompress without triggering their abandonment alarm.",
          },
          {
            id: "b",
            text: "Walk out without saying when or if you'll talk again.",
            isCorrect: false,
            explanation:
              "Open-ended silence maximizes uncertainty and spikes the other person's threat system.",
          },
        ],
      },
      {
        id: "sc-att-3",
        dilemma:
          "Are avoidant individuals actually calm inside when they shut down?",
        options: [
          {
            id: "a",
            text: "Often no—physiological measures frequently show elevated heart rate and cortisol beneath a flat exterior.",
            isCorrect: true,
            explanation:
              "Accurate. Deactivation suppresses outward expression, not necessarily internal autonomic arousal.",
          },
          {
            id: "b",
            text: "Yes, they feel zero physiological stress during conflict.",
            isCorrect: false,
            explanation:
              "False. Suppression masks arousal rather than eliminating it.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-replay-2am",
    pillarId: "pillar-emotional-brain",
    slug: "why-you-replay-embarrassing-moments-at-2am",
    title: "Why You Replay Embarrassing Moments at 2 AM",
    curiosityHook:
      "Why can your brain effortlessly forget a grocery list from this morning, yet replay one awkward sentence you said at a party four years ago in 4K resolution at 2 AM?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-01-15T09:00:00.000Z",
    storyStage: {
      scene:
        "The lights are off. Your room is silent. Suddenly, your mind cues up an awkward joke you made in 2021 that fell flat. You physically wince into your pillow as if it happened ten minutes ago.",
      question:
        "Why does your brain ambush you with social cringes specifically when you're lying in the dark?",
      options: [
        {
          id: "opt-1",
          label: "Because everyone in that room still remembers and judges you for it.",
          isCorrect: false,
          feedback:
            "That's the Spotlight Effect—people remember far less about our awkward moments than we assume.",
        },
        {
          id: "opt-2",
          label: "With external tasks gone, the Default Mode Network takes over, and your fatigued prefrontal cortex struggles to inhibit emotionally tagged social memories.",
          isCorrect: true,
          feedback:
            "Precisely. The DMN runs social simulations during rest, while sleep-deprived executive control loses its grip on amygdala-tagged embarrassment.",
        },
        {
          id: "opt-3",
          label: "Melatonin directly triggers shame memories.",
          isCorrect: false,
          feedback:
            "Melatonin regulates circadian timing, not shame; it's the drop in external distraction and executive inhibition.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Spotlight Effect Meets Default Mode Rumination",
        summary:
          "Two biases collide at night. First, the Spotlight Effect makes you wildly overestimate how much others noticed your slip-up. Second, post-event rumination treats social embarrassment as an 'unsolved error' that your brain tries to simulate and fix.",
        keyShift:
          "The cringe isn't a sign that you are broken—it's your social-learning simulator trying to prevent future status loss, using an exaggerated audience estimate.",
      },
      biologicalTrigger: {
        title: "Default Mode Network & Fatigued PFC Inhibition",
        summary:
          "When goal-directed attention powers down, the Default Mode Network (mPFC + Posterior Cingulate Cortex) ramps up autobiographical replay. Late at night, dorsolateral PFC inhibitory control is depleted, letting amygdala-tagged memories feel fresh.",
        circuit: "Default Mode Network (mPFC + PCC) ↔ Amygdala + Hippocampus",
        neurotransmitters: ["CORTISOL", "NOREPINEPHRINE"],
        latency: "Sustained nocturnal DMN loop",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Default Mode Network (mPFC, PCC, Precuneus) running self-referential simulation",
          "Amygdala tagging social-status errors with high emotional salience",
          "Dorsolateral PFC fatigue reducing top-down cognitive reappraisal at night",
        ],
        neurochemistry: [
          {
            name: "Norepinephrine",
            role: "Re-arouses the sympathetic system during vivid mental replay, making you physically wince.",
          },
        ],
        evolutionaryPurpose:
          "Offline replay helps social animals extract lessons from status blunders so they don't repeat them in front of the group.",
      },
      everydayMirrors: {
        relationships:
          "Replaying a clumsy phrase from a first date and assuming it ruined everything.",
        collegeOrWork:
          "Lying awake re-reading an email you sent hours ago, convinced a tiny typo sounded rude.",
        socialSituations:
          "Waving back at someone who was waving at the person behind you—and remembering it years later.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "The Spotlight Effect (Gilovich et al., 2000) and DMN-mediated rumination are robustly supported across social psychology and neuroimaging.",
        studies: [
          {
            citation: "Gilovich, Medvec & Savitsky, JPSP (2000)",
            finding:
              "Participants wearing an embarrassing t-shirt estimated ~50% of observers noticed it; actual recall was ~23%.",
            year: 2000,
          },
          {
            citation: "Hamilton et al., Biological Psychiatry (2015)",
            finding:
              "Linked excessive DMN–subgenual PFC coupling to repetitive negative self-focused rumination.",
            year: 2015,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-2am-1",
        dilemma:
          "At 1:45 AM, an embarrassing memory from two years ago pops up and your heart rate climbs. What interrupts the DMN loop fastest?",
        options: [
          {
            id: "a",
            text: "Shift to a low-arousal external cognitive anchor (e.g., mental imagery of a neutral room or slow-paced breathing) instead of arguing with the memory.",
            isCorrect: true,
            explanation:
              "Correct. Engaging non-emotional working memory or sensory focus pulls activity out of the self-referential DMN.",
          },
          {
            id: "b",
            text: "Analyze every detail of what people must have thought of you.",
            isCorrect: false,
            explanation:
              "Analytical dissection inside the DMN feeds the Spotlight Effect and prolongs arousal.",
          },
        ],
      },
      {
        id: "sc-2am-2",
        dilemma:
          "You spilled coffee on yourself before a presentation and feel everyone is staring at the stain. What does Gilovich's research predict?",
        options: [
          {
            id: "a",
            text: "Far fewer people notice or remember it than your internal spotlight estimates.",
            isCorrect: true,
            explanation:
              "Yes. Others are mostly preoccupied with their own internal spotlights.",
          },
          {
            id: "b",
            text: "Roughly 90% of the room will remember it a week later.",
            isCorrect: false,
            explanation:
              "Observers consistently notice far less than the actor assumes.",
          },
        ],
      },
      {
        id: "sc-2am-3",
        dilemma:
          "Why does the exact same memory feel manageable at 10 AM but overwhelming at 2 AM?",
        options: [
          {
            id: "a",
            text: "Fatigued prefrontal inhibition and lack of external sensory competition.",
            isCorrect: true,
            explanation:
              "Spot on. Daylight tasks engage the Executive Control Network, naturally quieting the DMN.",
          },
          {
            id: "b",
            text: "The memory literally grows larger in the hippocampus overnight.",
            isCorrect: false,
            explanation:
              "Memory size doesn't grow; top-down gating weakens when tired.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-habit-loop-wiring",
    pillarId: "pillar-behavior-habits",
    slug: "how-cue-routine-reward-wiring-builds-habits",
    title: "How Cue-Routine-Reward Wiring Builds Habits",
    curiosityHook:
      "You walked into the kitchen to grab a glass of water—and somehow ended up with your phone in your hand and the fridge open. Who was driving?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-01-16T09:00:00.000Z",
    storyStage: {
      scene:
        "You sit down at your desk to start a difficult report. Before you consciously decide to procrastinate, your fingers have already typed a social media URL into a new tab. You didn't choose it—it executed like a macro.",
      question:
        "Which brain shift explains why habits run on autopilot even against your goals?",
      options: [
        {
          id: "opt-1",
          label: "Control shifts from goal-directed prefrontal cortex to the sensorimotor basal ganglia (striatum).",
          isCorrect: true,
          feedback:
            "Exactly. As a behavior repeats in a stable context, the dorsal striatum 'chunks' the sequence so it fires automatically upon seeing the cue.",
        },
        {
          id: "opt-2",
          label: "Your prefrontal cortex forgets your goals completely.",
          isCorrect: false,
          feedback:
            "You still know your goals; the habit loop simply fires faster than deliberate executive control.",
        },
        {
          id: "opt-3",
          label: "The cerebellum stores emotional desires.",
          isCorrect: false,
          feedback:
            "Motor coordination involves the cerebellum, but stimulus-response habit chunking is driven by the basal ganglia.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Context-Dependent Automation (Cue → Routine → Reward)",
        summary:
          "Habits are energy-saving shortcuts. When a specific cue (sitting at a desk, feeling bored, walking through a doorway) reliably precedes a routine and a relief or reward, the brain binds them into a single unit. Willpower fails because it fights an automated reflex.",
        keyShift:
          "Don't try to delete a habit with sheer grit—keep the cue and reward, and swap the routine or redesign the friction.",
      },
      biologicalTrigger: {
        title: "Basal Ganglia Chunking",
        summary:
          "Ann Graybiel's research showed that as a habit forms, firing in the dorsolateral striatum shifts from continuous effort during the task to sharp spikes only at the start (cue) and end (reward) of the chunk.",
        circuit: "Sensory Cortex → Dorsolateral Striatum (Basal Ganglia) → Motor Output",
        neurotransmitters: ["DOPAMINE", "GABA", "GLUTAMATE"],
        latency: "+150ms cue-to-motor initiation",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Ventral striatum / prefrontal loop during early goal-directed learning",
          "Dorsolateral striatum taking over for automatic stimulus-response execution",
          "Infralimbic cortex acting as a switch for habit expression",
        ],
        neurochemistry: [
          {
            name: "Dopamine",
            role: "Stamps in the cue–routine association during early learning; once automated, the cue itself triggers execution.",
          },
        ],
        evolutionaryPurpose:
          "Frees expensive prefrontal working memory for novel problems while automating survival routines.",
      },
      everydayMirrors: {
        relationships:
          "Automatically reaching for your phone during a lull in dinner conversation because boredom is the cue.",
        collegeOrWork:
          "Opening a distraction tab the instant you hit a confusing paragraph—avoiding friction is the reward.",
        socialSituations:
          "Saying 'I'm fine' automatically when asked how you are, even when you're exhausted.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "The shift from goal-directed (dorsomedial striatum/PFC) to habitual (dorsolateral striatum) control is a cornerstone of behavioral neuroscience.",
        studies: [
          {
            citation: "Graybiel, Annual Review of Neuroscience (2008)",
            finding:
              "Demonstrated neural 'chunking' in the basal ganglia where activity brackets the beginning and end of habitual sequences.",
            year: 2008,
          },
          {
            citation: "Wood & Neal, Psychological Review (2007)",
            finding:
              "Showed ~40–45% of daily actions are context-cued habits rather than conscious decisions.",
            year: 2007,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-hab-1",
        dilemma:
          "Every afternoon at 4 PM you feel tired and buy a sugary snack, even though you want to cut back. What is the most effective intervention?",
        options: [
          {
            id: "a",
            text: "Identify the cue (4 PM energy dip), keep a brisk 5-minute walk or sparkling water ready as the new routine, and remove snack visibility.",
            isCorrect: true,
            explanation:
              "Correct. Cue-routine substitution plus environmental friction works with basal ganglia wiring rather than against it.",
          },
          {
            id: "b",
            text: "Keep the snack on your desk to 'train your willpower.'",
            isCorrect: false,
            explanation:
              "Constant visual cues repeatedly fire striatal urge signals until executive fatigue wins.",
          },
        ],
      },
      {
        id: "sc-hab-2",
        dilemma:
          "Why do old habits often relapse during a stressful week?",
        options: [
          {
            id: "a",
            text: "Stress impairs prefrontal goal-directed control, causing the brain to default to older dorsolateral striatal habits.",
            isCorrect: true,
            explanation:
              "Yes. High cortisol and fatigue shift control back toward automated habits.",
          },
          {
            id: "b",
            text: "Habits are permanently erased after 21 days, so it must be a new habit.",
            isCorrect: false,
            explanation:
              "False. The '21 days' rule is a myth (Lally et al. found a median of 66 days), and old habit traces remain.",
          },
        ],
      },
      {
        id: "sc-hab-3",
        dilemma:
          "What does 'task-bracketing' in the striatum look like once a habit is ingrained?",
        options: [
          {
            id: "a",
            text: "High neural firing at the cue and reward, with minimal prefrontal effort in the middle.",
            isCorrect: true,
            explanation:
              "Spot on. That efficiency is why habits feel effortless once initiated.",
          },
          {
            id: "b",
            text: "Constant maximum firing in the prefrontal cortex throughout the routine.",
            isCorrect: false,
            explanation:
              "That describes novel, effortful learning—not an automated habit.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-body-language-myths",
    pillarId: "pillar-behavior-habits",
    slug: "body-language-myths-vs-real-micro-behaviors",
    title: "Body Language Myths vs. Real Micro-Behaviors",
    curiosityHook:
      "Pop psychology says 'crossed arms mean defensiveness' and 'looking up-left means lying.' How much of that actually survives controlled lab testing?",
    evidenceTier: "MYTH_CHECK",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-01-17T09:00:00.000Z",
    storyStage: {
      scene:
        "You're watching an interview or sitting across from a coworker. They cross their arms, glance up to their left, and pause for two seconds before answering. An online body-language video told you this is a 'textbook deception cluster.'",
      question:
        "What does peer-reviewed deception research actually say about gaze direction and crossed arms?",
      options: [
        {
          id: "opt-1",
          label: "Looking up-left reliably indicates someone is fabricating a lie.",
          isCorrect: false,
          feedback:
            "Controlled studies (including Wiseman et al., 2012) found zero correlation between eye-direction patterns and lying.",
        },
        {
          id: "opt-2",
          label: "Single gestures have no universal 'Pinocchio' meaning; real behavioral shifts show up in baseline changes and cognitive load.",
          isCorrect: true,
          feedback:
            "Correct. Someone crossing their arms might simply be cold or comfortable. Valid nonverbal analysis compares a person against their own baseline and looks for cognitive-load markers.",
        },
        {
          id: "opt-3",
          label: "Trained lie-detectors spot deception at 95% accuracy from micro-expressions alone.",
          isCorrect: false,
          feedback:
            "Meta-analyses (Bond & DePaulo, 2006) show average human accuracy at detecting lies from demeanor is ~54%—barely above a coin flip.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Context, Baseline, and Cognitive Load (Not Magic Tells)",
        summary:
          "Pop-psych body language treats human movement like a dictionary ('arm cross = closed off'). In reality, gestures are polysemous—they mean different things depending on temperature, posture, culture, and personality. What actually leaks under stress is cognitive load and deviation from a person's personal baseline.",
        keyShift:
          "Stop hunting for single 'liar tells.' Observe changes from someone's baseline comfort and notice when verbal detail drops under cognitive load.",
      },
      biologicalTrigger: {
        title: "Autonomic Leakage & Cognitive Load Interference",
        summary:
          "Fabricating and maintaining a cover story taxes working memory in the prefrontal cortex. That load can reduce natural illustrative hand gestures (illustrators) and increase self-soothing pacifying touches—though both also happen during honest anxiety.",
        circuit: "Prefrontal Working Memory ↔ Motor Cortex / Autonomic Pacifiers",
        neurotransmitters: ["NOREPINEPHRINE", "CORTISOL"],
        latency: "Context-dependent; no fixed tell",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Dorsolateral PFC working memory load reducing spontaneous hand illustrators",
          "Somatosensory self-soothing (neck/face touching) calming autonomic arousal",
          "Superior temporal sulcus (STS) integrating multi-modal social cues",
        ],
        neurochemistry: [
          {
            name: "Norepinephrine",
            role: "Increases fidgeting or stiffness during any high-stakes stress—whether lying or telling an anxious truth.",
          },
        ],
        evolutionaryPurpose:
          "Self-touching (pacifiers) stimulates cutaneous nerves that down-regulate sympathetic arousal during social tension.",
      },
      everydayMirrors: {
        relationships:
          "Assuming a partner is hiding something because they paused or looked away, when they may just be retrieving a memory or feeling tired.",
        collegeOrWork:
          "A candidate crossing their arms in a chilly interview room isn't necessarily hostile—they may simply be cold.",
        socialSituations:
          "Noticing a friend's sudden drop in animated hand gestures when a sensitive topic comes up—a cue to check in gently, not accuse.",
      },
      labEvidence: {
        confidence: "MYTH_CHECK",
        confidenceSummary:
          "Debunks NLP eye-accessing cues and pop-psych 'Pinocchio' tells. Meta-analyses show nonverbal cues to deception are weak and context-dependent.",
        studies: [
          {
            citation: "Bond & DePaulo, Personality & Social Psychology Review (2006)",
            finding:
              "Across 206 studies, human accuracy at detecting deception from demeanor averaged 54% (chance = 50%).",
            year: 2006,
          },
          {
            citation: "Wiseman et al., PLoS ONE (2012)",
            finding:
              "Tested NLP eye-movement claims in controlled trials and found no evidence linking gaze direction to truth vs. lying.",
            year: 2012,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-bl-1",
        dilemma:
          "A teammate crosses their arms and leans back during a design review. What is the most evidence-based read?",
        options: [
          {
            id: "a",
            text: "Treat it as ambiguous—check against their normal posture, room temperature, and what they actually say.",
            isCorrect: true,
            explanation:
              "Correct. Single static postures cannot be decoded reliably in isolation.",
          },
          {
            id: "b",
            text: "Conclude immediately that they reject your idea.",
            isCorrect: false,
            explanation:
              "Over-interpreting single postures leads to false mind-reading.",
          },
        ],
      },
      {
        id: "sc-bl-2",
        dilemma:
          "Why can an innocent person look 'nervous' (fidgeting, avoiding eye contact) under questioning?",
        options: [
          {
            id: "a",
            text: "Autonomic arousal responds to the stakes of being suspected, not guilt itself.",
            isCorrect: true,
            explanation:
              "Yes. This is called the Othello Error—mistaking truthful fear of disbelief for deception.",
          },
          {
            id: "b",
            text: "Honest people never experience sympathetic arousal.",
            isCorrect: false,
            explanation:
              "False. High-stakes interrogation triggers norepinephrine in truthful and deceptive people alike.",
          },
        ],
      },
      {
        id: "sc-bl-3",
        dilemma:
          "Which cue actually has modest empirical support as a signal of high cognitive load during questioning?",
        options: [
          {
            id: "a",
            text: "A drop in spontaneous illustrative hand gestures combined with fewer verifiable details.",
            isCorrect: true,
            explanation:
              "Accurate. Cognitive-load approaches focus on verbal detail and reduced natural illustrators rather than eye-direction myths.",
          },
          {
            id: "b",
            text: "Glancing up and to the right.",
            isCorrect: false,
            explanation:
              "Debunked in controlled trials.",
          },
        ],
      },
    ],
  },
];

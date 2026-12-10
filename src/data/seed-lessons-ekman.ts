import type { Lesson } from "@/types/psychology";

export const EKMAN_FLAGSHIP_LESSONS: Lesson[] = [
  {
    id: "lesson-refractory-period",
    pillarId: "pillar-emotional-brain",
    slug: "the-emotional-refractory-period-when-angry",
    title: "The Emotional Refractory Period: Why You Can't Hear Reason When Angry",
    curiosityHook:
      "Two minutes into a tense argument, your friend admits they messed up and gives a completely fair explanation. Yet your chest stays tight and you catch yourself hunting for *new* reasons to stay annoyed—why?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-01-24T09:00:00.000Z",
    storyStage: {
      scene:
        "You and a close friend or partner get into a sharp disagreement over something small—a late reply or a forgotten favor. Two minutes in, they pause, admit they messed up, and give a completely reasonable explanation. Yet your jaw stays clenched, and your brain keeps scanning for *other* things they did wrong last month.",
      question:
        "What happens to your memory and perception during the first few minutes after a strong emotion fires?",
      options: [
        {
          id: "opt-1",
          label: "Your brain immediately updates as soon as you hear a logical apology.",
          isCorrect: false,
          feedback:
            "If only! During the first few minutes of arousal, contradictory facts are actively filtered out.",
        },
        {
          id: "opt-2",
          label: "You enter an Emotional Refractory Period—your brain temporarily filters out contradicting facts and spotlights evidence that justifies the feeling.",
          isCorrect: true,
          feedback:
            "Exactly. Ekman described this as the Emotional Refractory Period: while arousal is elevated, mood-congruent memory and salience circuits trap perception inside the emotion.",
        },
        {
          id: "opt-3",
          label: "You consciously choose to stay mad out of stubbornness.",
          isCorrect: false,
          feedback:
            "It feels intentional from the outside, but norepinephrine and salience gating are physically biasing what your working memory retrieves.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "The Emotional Refractory Period & Mood-Congruent Filtering",
        summary:
          "Once an emotion fires, it doesn't just color how you feel—it temporarily hijacks what you notice and remember. Contradictory evidence ('they actually apologized') is discounted, while confirming evidence ('they always do this') is amplified until the physiological wave recedes.",
        keyShift:
          "Don't trust your conclusions during the first 15 minutes of an emotional spike. Treat intense certainty in minute two as a temporary perceptual filter, not objective truth.",
      },
      biologicalTrigger: {
        title: "Amygdala Salience Lock & Prefrontal Narrowing",
        summary:
          "Norepinephrine and cortisol keep the amygdala and salience network locked onto threat cues while dampening dorsolateral PFC cognitive flexibility, making perspective-shifting physically effortful until vagal recovery clears the wave.",
        circuit: "Amygdala + Salience Network → Mood-Congruent Hippocampal Retrieval",
        neurotransmitters: ["NOREPINEPHRINE", "CORTISOL", "DOPAMINE (GATED)"],
        latency: "+200ms trigger / 5–20m refractory window",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Salience Network locking attention onto threat-consistent details",
          "Mood-congruent memory retrieval biasing hippocampal recall toward past grievances",
          "Ventromedial PFC requiring 10–20 minutes of lower arousal to re-appraise neutrally",
        ],
        neurochemistry: [
          {
            name: "Norepinephrine",
            role: "Narrows attentional spotlight onto perceived slights and keeps sympathetic tension high.",
          },
          {
            name: "Cortisol",
            role: "Sustains readiness for 15–30 minutes after an argument, prolonging the refractory window.",
          },
        ],
        evolutionaryPurpose:
          "During a real physical threat, stopping to second-guess your alarm mid-crisis could be fatal; staying committed to defensive action kept ancestors alive.",
      },
      everydayMirrors: {
        relationships:
          "Saying things in minute two of an argument that sound completely absurd to you two hours later once the refractory period ends.",
        collegeOrWork:
          "Reading a brief 'Okay.' text from a manager as passive-aggressive simply because you are already stressed from traffic.",
        socialSituations:
          "Feeling anxious before a test and suddenly remembering every past mistake while blanking on your actual strengths.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Aligns Ekman's Emotional Refractory Period model with decades of mood-congruent memory, affective priming, and autonomic recovery research.",
        studies: [
          {
            citation: "Ekman, Emotions Revealed (2003)",
            finding:
              "Formulated the refractory period of emotion during which information inconsistent with the active emotion is filtered out.",
            year: 2003,
          },
          {
            citation: "Bower, American Psychologist (1981)",
            finding:
              "Demonstrated mood-congruent memory: active emotional states selectively prime retrieval of matching memories.",
            year: 1981,
          },
        ],
      },
    },
    causal_timeline: [
      {
        horizon: "1 Second",
        system: "Amygdala & Salience Network",
        mechanism:
          "A perceived slight fires an immediate threat-appraisal spike before conscious logic weighs in.",
      },
      {
        horizon: "Minutes",
        system: "Refractory Perceptual Filter",
        mechanism:
          "Norepinephrine narrows attention; apologies or neutral facts are dismissed as insincere.",
      },
      {
        horizon: "Hours–Days",
        system: "Vagal Recovery & Reappraisal",
        mechanism:
          "Once heart rate and cortisol settle, the PFC can re-read the exact same message neutrally.",
      },
      {
        horizon: "Months–Years",
        system: "Cooldown Habits",
        mechanism:
          "Practicing a 20-minute pause rule builds automatic prefrontal spacing before replying.",
      },
      {
        horizon: "Evolutionary",
        system: "Commitment to Defense",
        mechanism:
          "Brief perceptual tunnel vision prevented hesitation during ancestral physical confrontations.",
      },
    ],
    scenarios: [
      {
        id: "sc-ref-1",
        dilemma:
          "You receive a blunt 4-word email from your manager right after getting stuck in traffic, and your gut says 'They're furious with me.' What is the smartest neuro-biological move?",
        options: [
          {
            id: "a",
            text: "Delay replying for 15–20 minutes and run a vagal cooldown until the refractory period clears, then re-read neutrally.",
            isCorrect: true,
            explanation:
              "Correct. Waiting out the refractory window lets norepinephrine drop so your prefrontal cortex can evaluate the text without traffic-induced threat bias.",
          },
          {
            id: "b",
            text: "Reply immediately while your intuition feels sharpest.",
            isCorrect: false,
            explanation:
              "During a refractory spike, certainty feels high precisely because contradictory interpretations are blocked.",
          },
        ],
      },
      {
        id: "sc-ref-2",
        dilemma:
          "Why does a valid apology often fail to calm an argument in the first 60 seconds?",
        options: [
          {
            id: "a",
            text: "Mood-congruent filtering temporarily discounts evidence that contradicts the active anger.",
            isCorrect: true,
            explanation:
              "Yes. Giving each other a brief physiological cooldown lets the apology actually register.",
          },
          {
            id: "b",
            text: "Apologies never work in human relationships.",
            isCorrect: false,
            explanation:
              "Apologies work powerfully once both nervous systems exit the refractory window.",
          },
        ],
      },
      {
        id: "sc-ref-3",
        dilemma:
          "What physiological tool directly shortens the Emotional Refractory Period?",
        options: [
          {
            id: "a",
            text: "Long-exhale breathing (physiological sigh) in the Mind-Body Cascade Vagal Recovery mode.",
            isCorrect: true,
            explanation:
              "Spot on. Engaging the vagus nerve lowers cardiac arousal and restores prefrontal flexibility.",
          },
          {
            id: "b",
            text: "Re-reading the irritating message ten times in a row.",
            isCorrect: false,
            explanation:
              "Rumination re-fires the amygdala and extends the refractory window.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-duchenne-smile",
    pillarId: "pillar-behavior-habits",
    slug: "polite-smiles-vs-real-joy-duchenne-signal",
    title: "Polite Smiles vs. Real Joy: The Duchenne Eye-Muscle Signal",
    curiosityHook:
      "You unwrap a bright neon sweater you'd never wear and flash a warm 'Thank you, I love it!' Yet anyone watching closely senses something slightly stiff about your face. What gave you away?",
    evidenceTier: "ACTIVE_DEBATE",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-01-25T09:00:00.000Z",
    storyStage: {
      scene:
        "You tear open a gift from a relative and pull out a neon-green turtleneck. Instantly, you pull your mouth into a polite grin and say, 'Oh, wow, thank you!' Across the room, your sibling catches your eye and knows instantly you're faking it—even though your mouth was smiling.",
      question:
        "Which part of the face typically distinguishes a polite social smile from genuine delight?",
      options: [
        {
          id: "opt-1",
          label: "How wide your mouth opens and how many teeth show.",
          isCorrect: false,
          feedback:
            "You can consciously pull your mouth wide open anytime—that's controlled by voluntary motor cortex.",
        },
        {
          id: "opt-2",
          label: "The outer ring of muscle around the eyes (orbicularis oculi), which lifts the cheeks and crinkles the eye corners.",
          isCorrect: true,
          feedback:
            "Yes. Named the Duchenne smile, engaging the outer eye muscles (orbicularis oculi, pars lateralis) alongside the mouth is harder to fake on command—though modern studies show some people can voluntarily recruit it with practice.",
        },
        {
          id: "opt-3",
          label: "Only the eyebrows moving upward.",
          isCorrect: false,
          feedback:
            "Raising eyebrows signals surprise or greeting, not genuine Duchenne enjoyment.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Social Politeness vs. Spontaneous Delight (With Modern Nuance)",
        summary:
          "Humans smile for two very different reasons: social lubrication (politeness, appeasement, hiding discomfort) and genuine joy. Classic Ekman/Duchenne work highlighted the eye-crinkle difference; modern Constructed Emotion researchers (like Lisa Feldman Barrett) add that smiles also vary widely across cultures and contexts—meaning even a non-Duchenne smile can be genuine warmth, and skilled actors can fake eye crinkles.",
        keyShift:
          "Look at the eyes and cheeks as a *probabilistic clue* to spontaneous delight—not an infallible truth serum.",
      },
      biologicalTrigger: {
        title: "Dual Facial Motor Pathways",
        summary:
          "Voluntary social smiles travel from the primary motor cortex via the pyramidal tract to the *zygomatic major* (mouth corners). Genuine enjoyment preferentially recruits subcortical limbic/extrapyramidal pathways that also engage *orbicularis oculi* around the eyes.",
        circuit: "Motor Cortex (Voluntary Mouth) vs. Limbic/Extrapyramidal (Eyes + Mouth)",
        neurotransmitters: ["DOPAMINE", "ENDOGENOUS OPIOIDS", "ACETYLCHOLINE"],
        latency: "+150ms–400ms facial onset",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Zygomatic major — pulls lip corners up; easily controlled voluntarily",
          "Orbicularis oculi (pars lateralis) — raises cheeks and creates crow's-feet",
          "Constructed Emotion nuance: anterior insula & context shape whether a smile means joy, awkwardness, or politeness",
        ],
        neurochemistry: [
          {
            name: "Endogenous Opioids & Dopamine",
            role: "Drive spontaneous subcortical engagement of eye muscles during real amusement.",
          },
        ],
        evolutionaryPurpose:
          "Hard-to-fake facial signals helped group members distinguish genuine cooperative warmth from mere appeasement.",
      },
      everydayMirrors: {
        relationships:
          "Noticing when a friend is genuinely lit up by your good news versus politely smiling while distracted.",
        collegeOrWork:
          "Recognizing the stiff 'retail/customer-service smile' that stops below the cheekbones.",
        socialSituations:
          "Why 'Say cheese!' produces rigid grins in group photos, while a bad joke right before the shutter clicks triggers real eye-crinkle smiles.",
      },
      labEvidence: {
        confidence: "ACTIVE_DEBATE",
        confidenceSummary:
          "The Duchenne marker is robustly linked to positive affect (Ekman, Davidson & Friesen, 1990), but newer studies (Krumhuber & Manstead, 2009; Barrett et al., 2019) show deliberate Duchenne posing is possible and facial meaning depends heavily on context.",
        studies: [
          {
            citation: "Ekman, Davidson & Friesen, JPSP (1990)",
            finding:
              "Duchenne smiles (mouth + eye crinkles) correlated with left-frontal EEG positivity and self-reported enjoyment, unlike non-Duchenne smiles.",
            year: 1990,
          },
          {
            citation: "Barrett et al., Psychological Science in the Public Interest (2019)",
            finding:
              "Reviewed over 1,000 studies showing facial muscle movements vary substantially by culture and context, challenging simple 1-to-1 emotion-to-face decoding.",
            year: 2019,
          },
        ],
      },
    },
    visual_experiment: {
      title: "Interactive Face Muscle Mixer (FACS Lab)",
      isolatedPrompt:
        "Adjust the eyebrows, eyelids, and mouth corners—or test the presets—to see how voluntary mouth smiles differ from Duchenne joy and asymmetrical contempt.",
      experimentType: "face_muscle_mixer",
      guessOptions: [
        { id: "joy", label: "Genuine Duchenne Joy" },
        { id: "polite", label: "Polite Social Smile" },
      ],
      revealTitle: "Dual-Circuit Facial Coding",
      revealExplanation:
        "Notice how pulling mouth corners up alone looks polite or stiff, whereas adding cheek-lift / eyelid narrowing engages the Duchenne marker.",
    },
    scenarios: [
      {
        id: "sc-duc-1",
        dilemma:
          "You want natural, warm photos of your friends instead of stiff 'Say cheese!' grins. What works best?",
        options: [
          {
            id: "a",
            text: "Make them laugh right before taking the shot so limbic circuits recruit orbicularis oculi naturally.",
            isCorrect: true,
            explanation:
              "Correct. Spontaneous amusement engages both the mouth and eye-corner muscles.",
          },
          {
            id: "b",
            text: "Tell them to pull their mouth corners wider.",
            isCorrect: false,
            explanation:
              "Voluntary mouth widening without eye engagement looks even stiffer.",
          },
        ],
      },
      {
        id: "sc-duc-2",
        dilemma:
          "A colleague smiles without crinkling their eyes during a quick hallway greeting. Does that prove they secretly dislike you?",
        options: [
          {
            id: "a",
            text: "No—polite non-Duchenne smiles are normal social courtesy across cultures and don't prove hostility.",
            isCorrect: true,
            explanation:
              "Yes. Constructed Emotion research reminds us not to over-read polite social signals as hidden malice.",
          },
          {
            id: "b",
            text: "Yes, every non-Duchenne smile means deception.",
            isCorrect: false,
            explanation:
              "False. Polite smiles are everyday social grease, not lies.",
          },
        ],
      },
      {
        id: "sc-duc-3",
        dilemma:
          "Why is this lesson tagged 'Active Debate / Nuanced'?",
        options: [
          {
            id: "a",
            text: "While Duchenne smiles often track genuine joy, later research shows some people can pose eye crinkles voluntarily and context shapes meaning.",
            isCorrect: true,
            explanation:
              "Spot on. Holding both Ekman's physiology and Barrett's contextual nuance keeps your read accurate.",
          },
          {
            id: "b",
            text: "Because humans don't have orbicularis oculi muscles.",
            isCorrect: false,
            explanation:
              "The muscle anatomy is undisputed; the debate is over how tightly it maps to internal emotion.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-microexpressions-leaks",
    pillarId: "pillar-behavior-habits",
    slug: "half-second-leaks-what-microexpressions-actually-reveal",
    title: "Half-Second Leaks: What Microexpressions Actually Reveal",
    curiosityHook:
      "TV shows like *Lie to Me* claim a 1/5th-second eyebrow twitch turns you into a human polygraph. What does a real microexpression actually prove?",
    evidenceTier: "MYTH_CHECK",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-01-26T09:00:00.000Z",
    storyStage: {
      scene:
        "You ask a teammate, 'Are you totally fine taking on this extra weekend task?' For a fraction of a second—barely longer than a blink—their inner eyebrows pull upward and together, and their lower lip tightens. Then a smooth 'Yeah, no problem!' settles over their face.",
      question:
        "If someone flashes a 1/5th-of-a-second look of distress before smiling, what does that prove?",
      options: [
        {
          id: "opt-1",
          label: "They are definitely lying and have malicious intent.",
          isCorrect: false,
          feedback:
            "That's the TV myth! A brief flash of distress shows *concealed emotion* (overwhelm, stress, embarrassment)—not necessarily dishonesty.",
        },
        {
          id: "opt-2",
          label: "They are experiencing concealed emotional tension (like stress or hesitation) that leaked out before their social mask settled—not proof of lying.",
          isCorrect: true,
          feedback:
            "Exactly. Microexpressions (0.04s–0.5s) reflect a split-second tug-of-war between genuine feeling and social masking. An honest nervous person leaks stress too.",
        },
        {
          id: "opt-3",
          label: "Microexpressions happen constantly in every casual conversation.",
          isCorrect: false,
          feedback:
            "Porter & ten Brinke (2008) found full-face microexpressions are actually quite rare in everyday deception.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Concealed Emotion ≠ Lie Detection",
        summary:
          "Ekman's own research—and subsequent independent tests—never supported turning microexpressions into a courtroom lie detector. A microexpression only signals that someone felt a flash of emotion they tried to suppress. Why they suppressed it (politeness, stage fright, overwhelm, or deception) cannot be read from the face alone.",
        keyShift:
          "If you notice a half-second flash of stress, don't accuse someone of lying—use it as a gentle cue to offer psychological safety ('Are you sure your plate isn't too full?').",
      },
      biologicalTrigger: {
        title: "Subcortical Leakage vs. Cortical Masking",
        summary:
          "Subcortical affective circuits fire facial motor patterns in ~150ms, slightly ahead of voluntary prefrontal/motor-cortex masking (~300–500ms). That brief overlap creates a fleeting facial leak.",
        circuit: "Subcortical Limbic Impulse → Facial Nucleus vs. Motor Cortex Mask",
        neurotransmitters: ["NOREPINEPHRINE", "GLUTAMATE", "CORTISOL"],
        latency: "40ms–500ms transient facial flash",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Subcortical emotional pathways firing faster than deliberate motor suppression",
          "Theory of Constructed Emotion nuance: identical facial contractions (e.g., wide eyes + open mouth) occur in both peak triumph and sheer terror",
        ],
        neurochemistry: [
          {
            name: "Norepinephrine",
            role: "Elevates facial muscle readiness during any high-stakes social pressure.",
          },
        ],
        evolutionaryPurpose:
          "Social living requires regulating raw impulses to keep peace, creating natural tension between spontaneous feeling and deliberate display rules.",
      },
      everydayMirrors: {
        relationships:
          "A friend briefly flashes sadness when you announce you're moving away, then immediately smiles to support you.",
        collegeOrWork:
          "A teammate masking burnout so they don't look incapable in front of a manager.",
        socialSituations:
          "High-stakes interviews where an honest candidate leaks anxiety.",
      },
      labEvidence: {
        confidence: "MYTH_CHECK",
        confidenceSummary:
          "Debunks the *Lie to Me* pop-psych myth. Controlled studies show microexpressions are rare and indicate emotional suppression rather than lying.",
        studies: [
          {
            citation: "Porter & ten Brinke, Psychological Science (2008)",
            finding:
              "Analyzed 697 emotional expressions and found genuine full microexpressions occurred in only ~2% of deceptive clips—far too rare to serve as a reliable lie detector.",
            year: 2008,
          },
          {
            citation: "Aviezer, Trope & Todorov, Science (2012)",
            finding:
              "Demonstrated that isolated peak-intensity faces (like screaming athletes) cannot even be reliably distinguished as winning vs. losing without body/situational context.",
            year: 2012,
          },
        ],
      },
    },
    visual_experiment: {
      title: "The Context Zoom-Out Experiment (Aviezer et al., 2012)",
      isolatedPrompt:
        "Look closely at this isolated high-intensity facial expression—eyes squeezed shut, brows furrowed, mouth wide open. Before zooming out, what is this person feeling?",
      experimentType: "context_zoom_out",
      guessOptions: [
        { id: "agony", label: "Devastating Loss / Agony" },
        { id: "triumph", label: "Olympic Gold / Pure Triumph" },
      ],
      revealTitle: "Context Decides What the Face Means",
      revealExplanation:
        "In Aviezer et al. (2012), observers couldn't tell winning from losing tennis players from isolated faces alone—only zooming out to see the body posture and trophy/stadium context revealed whether it was ecstatic victory or crushing defeat.",
    },
    scenarios: [
      {
        id: "sc-mic-1",
        dilemma:
          "You notice a junior teammate briefly flash overwhelm before saying 'Sure, I can take that on.' What is the best response?",
        options: [
          {
            id: "a",
            text: "Treat it as possible suppressed stress and say, 'No pressure—let's check your current workload first.'",
            isCorrect: true,
            explanation:
              "Correct. Responding to emotional tension with curiosity rather than accusation builds trust.",
          },
          {
            id: "b",
            text: "Confront them for 'lying' because you saw a microexpression.",
            isCorrect: false,
            explanation:
              "Masking overwhelm out of politeness or fear of judgment is not lying.",
          },
        ],
      },
      {
        id: "sc-mic-2",
        dilemma:
          "What did Aviezer et al. (2012) prove using photos of professional athletes?",
        options: [
          {
            id: "a",
            text: "Even intense facial expressions are ambiguous without surrounding body and situational context.",
            isCorrect: true,
            explanation:
              "Yes. Peak victory and peak defeat produce nearly identical facial muscle contractions.",
          },
          {
            id: "b",
            text: "Faces alone always reveal exact truth with 99% accuracy.",
            isCorrect: false,
            explanation:
              "False—context drives how we decode intense expressions.",
          },
        ],
      },
      {
        id: "sc-mic-3",
        dilemma:
          "How often did full-face microexpressions appear in Porter & ten Brinke's (2008) deception study?",
        options: [
          {
            id: "a",
            text: "Rarely (~2% of expressions), making them unreliable as a standalone lie detector.",
            isCorrect: true,
            explanation:
              "Spot on. Pop-TV dramatized a rare phenomenon into a superpower.",
          },
          {
            id: "b",
            text: "In 100% of lies.",
            isCorrect: false,
            explanation:
              "They are uncommon and occur in honest suppression too.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-moral-disgust-contempt",
    pillarId: "pillar-social-bonds",
    slug: "moral-disgust-and-contempt-relationship-predictor",
    title: "Moral Disgust & Contempt: Why Betrayal Triggers a Food-Poisoning Reflex",
    curiosityHook:
      "Why does watching someone take credit for a teammate's work make your nose wrinkle—and why is a tiny one-sided smirk the #1 facial predictor of relationship breakdown?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-01-27T09:00:00.000Z",
    storyStage: {
      scene:
        "During a tense discussion, one person doesn't yell or cry—instead, one corner of their mouth tightens and lifts slightly into a half-smirk, accompanied by a brief eye-roll. Nobody threw a punch, yet the warmth in the room instantly dies.",
      question:
        "Why did Paul Ekman and relationship researcher John Gottman flag this asymmetrical half-smirk (contempt) as uniquely corrosive to social bonds?",
      options: [
        {
          id: "opt-1",
          label: "Because it signals a stance of moral superiority—treating the other person as beneath respect.",
          isCorrect: true,
          feedback:
            "Exactly. Unlike anger (which attacks a behavior) or sadness (which seeks comfort), contempt combines disgust with hierarchy—signaling 'you are inferior or tainted.'",
        },
        {
          id: "opt-2",
          label: "Because asymmetrical smiles always mean someone is joking.",
          isCorrect: false,
          feedback:
            "A unilateral lip-corner tighten/lift is the classic facial signature of contempt, not playful humor.",
        },
        {
          id: "opt-3",
          label: "Because facial expressions have no effect on relationship trust.",
          isCorrect: false,
          feedback:
            "Gottman's longitudinal lab work identified contempt as the single strongest predictor of divorce.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "From Toxin Rejection to Contemptuous Superiority",
        summary:
          "Disgust evolved to expel rotten food; moral disgust redirects that reflex against unfairness and betrayal. When disgust turns chronic toward a *person* rather than a single act, it mutates into **contempt**—an asymmetrical expression of moral superiority that shuts down repair.",
        keyShift:
          "You can disagree fiercely with someone's *action* using anger and still repair the bond. Once contempt treats the *person* as disgusting or inferior, connection erodes.",
      },
      biologicalTrigger: {
        title: "Anterior Insula, Levator Labii & Buccinator Asymmetry",
        summary:
          "Moral disgust recruits the anterior insula and *levator labii* (nose wrinkle). Contempt engages unilateral *buccinator* / *zygomatic* tightening (one-sided smirk), activating threat and shame alarms in the observer's amygdala and dACC.",
        circuit: "Anterior Insula (Disgust) + Unilateral Motor Asymmetry → Observer dACC",
        neurotransmitters: ["CORTISOL", "NOREPINEPHRINE"],
        latency: "+300ms expression / Long-term relational wear",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Anterior insula linking visceral revulsion to moral norm violations",
          "Unilateral lip-corner tightening—Ekman noted contempt is the only consistently asymmetrical basic expression",
          "Observer dACC & autonomic stress spiking when receiving contemptuous dismissal",
        ],
        neurochemistry: [
          {
            name: "Cortisol & Autonomic Stress",
            role: "Gottman's lab found receiving contempt elevates stress physiology and predicts immune/relationship strain.",
          },
        ],
        evolutionaryPurpose:
          "Signaling disdain enforced group norms against free-riders, though in close pair-bonds it acts as a poison.",
      },
      everydayMirrors: {
        relationships:
          "Eye-rolling, mocking tone, or a dismissive half-smirk during conflict—Gottman's #1 warning sign among the 'Four Horsemen.'",
        collegeOrWork:
          "Watching someone steal credit triggers the nose-wrinkle disgust reflex; feeling superior to peers breeds team-killing contempt.",
        socialSituations:
          "Sarcastic sneering in group debates shuts down honest dialogue faster than outright anger.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Supported by Chapman et al. (2009) on moral disgust EMG, Ekman & Friesen on contempt asymmetry, and Gottman's longitudinal dyadic research.",
        studies: [
          {
            citation: "Gottman & Levenson, Journal of Marriage and Family (2000)",
            finding:
              "Identified contempt (often coded via Ekman's FACS unilateral smirk) as the strongest predictor of relationship dissolution.",
            year: 2000,
          },
          {
            citation: "Chapman et al., Science (2009)",
            finding:
              "Linked moral unfairness directly to anterior insula and levator labii disgust activation.",
            year: 2009,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-con-1",
        dilemma:
          "During a conflict with your partner, you feel a sarcastic eye-roll or mocking remark rising. What shifts the trajectory?",
        options: [
          {
            id: "a",
            text: "Replace contempt with a specific, non-insulting complaint about the *situation* ('I felt overwhelmed when the plan changed').",
            isCorrect: true,
            explanation:
              "Correct. Addressing a concrete behavior preserves mutual respect and keeps repair possible.",
          },
          {
            id: "b",
            text: "Deliver the sarcastic smirk to show you're unaffected.",
            isCorrect: false,
            explanation:
              "Contempt spikes the other person's defensive alarm and blocks conflict repair.",
          },
        ],
      },
      {
        id: "sc-con-2",
        dilemma:
          "What makes contempt structurally unique among Ekman's core facial expressions?",
        options: [
          {
            id: "a",
            text: "It is consistently asymmetrical—tightening and lifting only one corner of the mouth.",
            isCorrect: true,
            explanation:
              "Yes. That unilateral smirk is its hallmark.",
          },
          {
            id: "b",
            text: "It only occurs during sleep.",
            isCorrect: false,
            explanation:
              "It is an awake interpersonal superiority signal.",
          },
        ],
      },
      {
        id: "sc-con-3",
        dilemma:
          "Why is anger less damaging to a close bond than chronic contempt?",
        options: [
          {
            id: "a",
            text: "Anger protests a fixable boundary violation; contempt communicates disgust toward the other person's worth.",
            isCorrect: true,
            explanation:
              "Spot on. Boundaries can be negotiated; disdain destroys safety.",
          },
          {
            id: "b",
            text: "Anger releases oxytocin.",
            isCorrect: false,
            explanation:
              "Anger is still sympathetic arousal, just without the superiority/disgust framing.",
          },
        ],
      },
    ],
  },
];

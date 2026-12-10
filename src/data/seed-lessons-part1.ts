import type { Lesson } from "@/types/psychology";

export const FLAGSHIP_LESSONS_PART_1: Lesson[] = [
  {
    id: "lesson-heart-races-before-speak",
    pillarId: "pillar-mind-body-loop",
    slug: "why-your-heart-races-before-speak",
    title: "Why Your Heart Races Before You Speak",
    curiosityHook:
      "You are sitting in a calm meeting room. Your name hasn't even been called yet—so why is your heart hammering against your ribs like you just sprinted up three flights of stairs?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-01-10T09:00:00.000Z",
    storyStage: {
      scene:
        "You're around a conference table. Two people ahead of you are finishing their updates. You know your turn is in thirty seconds. Nobody is holding a weapon, and the room is climate-controlled. Yet your palms turn cold, your throat tightens, and your pulse climbs past 115 bpm before you utter a single syllable.",
      question:
        "In the milliseconds before you feel 'nervous,' which happens first inside your nervous system?",
      options: [
        {
          id: "opt-1",
          label: "Your conscious mind worries about looking foolish, which then tells your heart to speed up.",
          isCorrect: false,
          feedback:
            "It feels that way in hindsight, but conscious thought is actually too slow. Subcortical threat detection fires in ~50ms—before your prefrontal cortex even finishes framing the worry.",
        },
        {
          id: "opt-2",
          label: "Your salience network flags social evaluation as a survival stake, triggering an autonomic surge before you consciously feel anxious.",
          isCorrect: true,
          feedback:
            "Exactly. The amygdala and anterior insula detect social stakes subcortically, releasing norepinephrine and epinephrine. Your conscious 'nervousness' is partly your brain reading your own racing heart.",
        },
        {
          id: "opt-3",
          label: "Your lungs run out of oxygen from sitting still, forcing your heart to compensate.",
          isCorrect: false,
          feedback:
            "Oxygen levels are normal. The surge is anticipatory mobilization—your sympathetic nervous system preparing skeletal muscles for high-stakes action.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Social Evaluation as Survival Threat",
        summary:
          "For ancestral humans, losing status or being rejected by the group meant losing protection and food. Your brain never built a separate 'mild public speaking' circuit—it repurposed the physical threat alarm whenever you anticipate being judged by peers.",
        keyShift:
          "Stop treating a racing heart as proof that you are failing. It is high-octane fuel delivery—your body misclassifying social visibility as a physical sprint.",
      },
      biologicalTrigger: {
        title: "Salience Network & Sympathetic Ignition",
        summary:
          "The anterior insula and dorsal anterior cingulate cortex (Salience Network) signal the amygdala and hypothalamus, which fire down the sympathetic chain to release norepinephrine and adrenal epinephrine.",
        circuit: "Salience Network → Amygdala → Hypothalamus → Adrenal Medulla",
        neurotransmitters: ["NOREPINEPHRINE", "EPINEPHRINE", "CORTISOL"],
        latency: "+50ms subcortical / +500ms cardiac shift",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Salience Network (Anterior Insula + dACC) switching attention inward",
          "Locus Coeruleus flooding cortex with norepinephrine for hyper-vigilance",
          "Vagal withdrawal: parasympathetic brake lifts off the sinoatrial node",
        ],
        neurochemistry: [
          {
            name: "Norepinephrine",
            role: "Sharpens focus on potential social threats and accelerates heart rate.",
          },
          {
            name: "Epinephrine (Adrenaline)",
            role: "Mobilizes glucose and diverts blood from digestion to large muscles.",
          },
          {
            name: "Cortisol",
            role: "Follows via the HPA axis ~10–15 minutes later to sustain energy.",
          },
        ],
        evolutionaryPurpose:
          "Anticipatory arousal prepares the organism to defend territory or status before a confrontation peaks, minimizing reaction latency.",
      },
      everydayMirrors: {
        relationships:
          "Feeling a sudden chest tightness right before bringing up a sensitive boundary with your partner—your body treats relationship rupture like physical danger.",
        collegeOrWork:
          "Waiting for your turn in a standup or seminar: your brain rehearses worst-case social outcomes, keeping the sympathetic accelerator pressed.",
        socialSituations:
          "Walking into a crowded room where you know nobody; your salience network scans faces for acceptance cues, raising baseline heart rate.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Robustly replicated across neuroimaging, psychophysiology, and Trier Social Stress Test (TSST) meta-analyses.",
        studies: [
          {
            citation: "Kirschbaum et al., Neuropsychobiology (1993)",
            finding:
              "Public speaking under social-evaluative threat reliably produces 2–3x salivary cortisol spikes and rapid heart rate elevation.",
            year: 1993,
          },
          {
            citation: "Seeley et al., Journal of Neuroscience (2007)",
            finding:
              "Identified the Salience Network (anterior insula and dACC) as the hub linking interoceptive arousal with executive control.",
            year: 2007,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-hr-1",
        dilemma:
          "You're about to pitch an idea to senior leadership and notice your voice trembling. Trying to force yourself to 'calm down' only makes you monitor your voice more.",
        options: [
          {
            id: "a",
            text: "Reappraise the arousal as 'excited readiness' and lengthen your exhales.",
            isCorrect: true,
            explanation:
              "Correct. Brooks (2014) showed reframing anxiety as excitement improves performance without fighting the sympathetic surge, while long exhales engage the vagal brake.",
          },
          {
            id: "b",
            text: "Tell yourself nothing is happening and suppress the physical sensations.",
            isCorrect: false,
            explanation:
              "Expressive suppression increases sympathetic load and consumes working memory you need for speaking.",
          },
        ],
      },
      {
        id: "sc-hr-2",
        dilemma:
          "A colleague says, 'I'm terrible at presentations because my heart always pounds beforehand.' What is the most accurate reframing?",
        options: [
          {
            id: "a",
            text: "A pounding heart means your salience network cares about the outcome—it's baseline mobilization, not incompetence.",
            isCorrect: true,
            explanation:
              "Yes. Cardiac arousal reflects perceived stakes, not skill level. Even seasoned performers experience sympathetic activation.",
          },
          {
            id: "b",
            text: "Confident speakers never experience norepinephrine spikes.",
            isCorrect: false,
            explanation:
              "False. Experienced speakers show similar physiological arousal; the difference lies in how they interpret and channel it.",
          },
        ],
      },
      {
        id: "sc-hr-3",
        dilemma:
          "Why does your mouth go dry right before speaking in front of a group?",
        options: [
          {
            id: "a",
            text: "Sympathetic activation inhibits salivary glands and gut motility to prioritize blood flow to muscles.",
            isCorrect: true,
            explanation:
              "Spot on. Digestion and salivation are parasympathetic ('rest-and-digest') functions that shut down during sympathetic dominance.",
          },
          {
            id: "b",
            text: "Dehydration caused by rapid thinking in the prefrontal cortex.",
            isCorrect: false,
            explanation:
              "Not dehydration—it is an autonomic resource-allocation shift.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-dopamine-wanting-not-liking",
    pillarId: "pillar-neural-engine",
    slug: "dopamine-is-about-wanting-not-liking",
    title: "Dopamine Is About Wanting, Not Liking",
    curiosityHook:
      "You've been scrolling for 45 minutes. You aren't even enjoying the posts anymore—so why is your thumb still pulling down to refresh?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-01-11T09:00:00.000Z",
    storyStage: {
      scene:
        "It's 11:30 PM. You're tired, your eyes sting, and the last ten short videos were completely forgettable. Yet every time you go to lock your phone, a quiet itch tells you the next swipe might be the good one.",
      question:
        "What is dopamine actually doing in your brain during this late-night scroll?",
      options: [
        {
          id: "opt-1",
          label: "Flooding your brain with pleasure every time you see a funny video.",
          isCorrect: false,
          feedback:
            "That's the pop-science myth. Hedonic 'liking' is driven mainly by endocannabinoids and opioid hotspots, not dopamine.",
        },
        {
          id: "opt-2",
          label: "Encoding 'reward prediction error'—driving the urge to seek the next unpredictable hit.",
          isCorrect: true,
          feedback:
            "Precisely. Dopamine spikes in anticipation of an uncertain reward and drops when reality under-delivers—keeping you chasing the next pull.",
        },
        {
          id: "opt-3",
          label: "Depleting completely until you fall asleep.",
          isCorrect: false,
          feedback:
            "Variable rewards keep phasic dopamine firing precisely because you don't know which swipe will pay off.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "Incentive Salience vs. Hedonic Pleasure",
        summary:
          "Kent Berridge's landmark work separated 'wanting' (motivation and craving) from 'liking' (actual pleasure). You can intensely want something—a slot machine pull, an unread notification, a mediocre snack—even when liking has flatlined.",
        keyShift:
          "When you feel trapped in a loop that no longer feels good, you aren't chasing pleasure—you are caught in an unfulfilled prediction-error loop.",
      },
      biologicalTrigger: {
        title: "Mesolimbic Reward Prediction Error",
        summary:
          "Ventral Tegmental Area (VTA) neurons project dopamine to the Nucleus Accumbens. They fire strongest not when you receive a known reward, but when an unpredictable cue hints that something better than expected might arrive.",
        circuit: "VTA → Nucleus Accumbens (Ventral Striatum) → Prefrontal Cortex",
        neurotransmitters: ["DOPAMINE", "GLUTAMATE"],
        latency: "+100ms–200ms cue-triggered phasic burst",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Mesolimbic pathway (VTA to Nucleus Accumbens) computing prediction error",
          "Hedonic hotspots in nucleus accumbens shell (mu-opioid & endocannabinoid)",
          "Prefrontal top-down inhibition struggling when fatigued",
        ],
        neurochemistry: [
          {
            name: "Dopamine (Phasic)",
            role: "Signals 'pay attention and move toward this cue—it might beat expectations.'",
          },
          {
            name: "Endogenous Opioids",
            role: "Actually mediate sensory pleasure and satisfaction ('liking').",
          },
        ],
        evolutionaryPurpose:
          "Kept foragers searching across uncertain environments. If satisfaction stopped movement too early, animals wouldn't explore new food sources.",
      },
      everydayMirrors: {
        relationships:
          "Intermittent affection in an inconsistent relationship creates stronger craving than steady, predictable warmth because uncertainty amplifies prediction error.",
        collegeOrWork:
          "Checking email or Slack every 4 minutes hoping for a positive message—the variable schedule hijacks the VTA.",
        socialSituations:
          "Waiting to see how many people liked a photo you posted; the unpredictability of the count is the hook.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "One of the most rigorously replicated findings in behavioral neuroscience across animal electrophysiology and human fMRI.",
        studies: [
          {
            citation: "Schultz et al., Science (1997)",
            finding:
              "Demonstrated that midbrain dopamine neurons encode reward prediction error rather than reward receipt itself.",
            year: 1997,
          },
          {
            citation: "Berridge & Robinson, Brain Research Reviews (1998)",
            finding:
              "Showed dopamine depletion eliminates 'wanting' (approach motivation) while leaving facial 'liking' reactions intact.",
            year: 1998,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-dop-1",
        dilemma:
          "You notice you enjoy a hobby much more when you do it for 30 minutes without checking your phone, yet you struggle to start.",
        options: [
          {
            id: "a",
            text: "High-frequency digital cues outcompete slower, predictable rewards in your VTA.",
            isCorrect: true,
            explanation:
              "Correct. Fast, variable-ratio cues produce sharper phasic dopamine spikes than slow-burn mastery, skewing initial 'wanting.'",
          },
          {
            id: "b",
            text: "You must not actually like the hobby anymore.",
            isCorrect: false,
            explanation:
              "False. Confusing low initial 'wanting' with low 'liking' is a classic metacognitive trap.",
          },
        ],
      },
      {
        id: "sc-dop-2",
        dilemma:
          "Why does a 'maybe' text reply occupy your thoughts far more than a clear 'yes' or 'no'?",
        options: [
          {
            id: "a",
            text: "Maximum uncertainty maximizes dopamine prediction-error signaling.",
            isCorrect: true,
            explanation:
              "Yes. At 50% uncertainty, VTA ramping is highest; once certainty arrives, prediction error collapses.",
          },
          {
            id: "b",
            text: "Your hippocampus cannot store uncertain memories.",
            isCorrect: false,
            explanation:
              "Uncertain outcomes are actually prioritized by salience circuits.",
          },
        ],
      },
      {
        id: "sc-dop-3",
        dilemma:
          "A productivity influencer claims you should do a 'dopamine fast' by staring at a wall so your brain 'resets all pleasure.' What's the nuance?",
        options: [
          {
            id: "a",
            text: "Reducing overstimulating cues lowers cue-triggered craving, though you can't literally 'zero out' dopamine.",
            isCorrect: true,
            explanation:
              "Accurate. Stepping away from supernormal stimuli recalibrates behavioral sensitivity to normal rewards, even though 'dopamine detox' is a pop-psych metaphor.",
          },
          {
            id: "b",
            text: "Dopamine is stored in a tank that empties completely if you don't use your phone.",
            isCorrect: false,
            explanation:
              "Neurotransmitters are continuously synthesized and recycled; it's receptor sensitivity and cue-conditioning that shift.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-social-rejection-pain",
    pillarId: "pillar-emotional-brain",
    slug: "why-social-rejection-hurts-like-physical-pain",
    title: "Why Social Rejection Hurts Like Physical Pain",
    curiosityHook:
      "Being left out of a group dinner doesn't break a bone or bruise your skin—so why does it produce an actual, physical ache in your chest?",
    evidenceTier: "ACTIVE_DEBATE",
    readingMinutes: 5,
    status: "published",
    createdAt: "2026-01-12T09:00:00.000Z",
    storyStage: {
      scene:
        "You open a group chat and see photos from a weekend trip that everyone else in your circle went on. Nobody mentioned it to you. Within seconds, your stomach drops, your chest feels heavy, and your focus for the rest of the afternoon evaporates.",
      question:
        "Why does social exclusion register with a distinctly physical, visceral ache?",
      options: [
        {
          id: "opt-1",
          label: "It's purely a figure of speech—language borrowed from physical injury.",
          isCorrect: false,
          feedback:
            "Brain imaging shows significant overlap in the affective pain matrix, particularly the dACC and anterior insula.",
        },
        {
          id: "opt-2",
          label: "Evolution piggybacked social attachment onto the brain's existing physical-pain alarm system.",
          isCorrect: true,
          feedback:
            "Yes. Mammals depend on caregivers and groups to survive, so neural circuits that signal bodily threat were co-opted to signal social disconnection—though the exact degree of overlap is still actively studied.",
        },
        {
          id: "opt-3",
          label: "Rejection directly damages peripheral nerves in the chest.",
          isCorrect: false,
          feedback:
            "No peripheral tissue damage occurs; the sensation is centrally generated via interoceptive and autonomic pathways.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "The Social Pain Overlap Hypothesis",
        summary:
          "When you experience ostracism or rejection, your brain doesn't just process it as an abstract social fact. It activates the affective 'alarm' component of pain—the part that says 'this matters urgently, fix it now'—even without sensory tissue damage.",
        keyShift:
          "Feeling genuinely hurt by exclusion isn't weakness or oversensitivity; it is an ancient mammalian attachment alarm doing its job.",
      },
      biologicalTrigger: {
        title: "dACC & Anterior Insula Activation",
        summary:
          "Neuroimaging during exclusion tasks (like Cyberball) shows activation in the dorsal anterior cingulate cortex (dACC) and anterior insula—regions that encode the distressing 'unpleasantness' of physical pain.",
        circuit: "dACC + Anterior Insula → Periaqueductal Gray / Autonomic Outflow",
        neurotransmitters: ["OPIOIDS (DROP)", "CORTISOL", "PRO-INFLAMMATORY CYTOKINES"],
        latency: "+300ms–1.5s affective alarm",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Dorsal Anterior Cingulate Cortex (dACC) — affective distress & conflict monitor",
          "Anterior Insula — visceral chest/stomach interoception",
          "Right Ventrolateral Prefrontal Cortex (rVLPFC) — down-regulating the sting",
        ],
        neurochemistry: [
          {
            name: "Endogenous Opioids",
            role: "Buffer both physical pain and social separation distress; levels dip during rejection.",
          },
          {
            name: "Inflammatory Cytokines (IL-6)",
            role: "Social evaluation stress can trigger mild immune-inflammatory signaling.",
          },
        ],
        evolutionaryPurpose:
          "In social species, isolation is nearly as lethal as a predator. Coupling social loss to pain motivation ensured individuals stayed bonded.",
      },
      everydayMirrors: {
        relationships:
          "A partner pulling away silently during an argument can feel more destabilizing than loud disagreement because withdrawal triggers the exclusion alarm.",
        collegeOrWork:
          "Being subtly sidelined from a project or lunch group drains cognitive bandwidth as dACC salience hijacks working memory.",
        socialSituations:
          "Seeing friends hang out online without an invite produces an immediate visceral drop before logic can contextualize it.",
      },
      labEvidence: {
        confidence: "ACTIVE_DEBATE",
        confidenceSummary:
          "Overlap in dACC/anterior insula is well-documented (Eisenberger et al., 2003), though newer multivariate fMRI work (Woo et al., 2014) shows fine-grained neural representations of physical vs. social pain remain distinguishable.",
        studies: [
          {
            citation: "Eisenberger, Lieberman & Williams, Science (2003)",
            finding:
              "Cyberball social exclusion activated dACC and anterior insula proportionally to self-reported distress.",
            year: 2003,
          },
          {
            citation: "Woo et al., Nature Communications (2014)",
            finding:
              "Multivariate pattern analysis revealed distinct voxel-level signatures for physical pain vs. social rejection despite shared gross regions.",
            year: 2014,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-rej-1",
        dilemma:
          "A friend hasn't replied to your message for two days and you feel a heavy knot in your stomach. What is the healthiest immediate interpretation?",
        options: [
          {
            id: "a",
            text: "My anterior insula is firing a generic exclusion alarm—ambiguous silence is not confirmed rejection.",
            isCorrect: true,
            explanation:
              "Correct. Separating the visceral alarm signal from objective evidence prevents premature catastrophizing.",
          },
          {
            id: "b",
            text: "If it hurts this much physically, they must definitely be mad at me.",
            isCorrect: false,
            explanation:
              "That is emotional reasoning—treating the intensity of the internal alarm as proof of external intent.",
          },
        ],
      },
      {
        id: "sc-rej-2",
        dilemma:
          "Why does a single dismissive comment often linger longer than ten compliments?",
        options: [
          {
            id: "a",
            text: "Social threat carries higher survival weight in salience circuits than neutral or positive status cues.",
            isCorrect: true,
            explanation:
              "Yes. Loss of belonging historically carried steeper survival penalties than incremental praise.",
          },
          {
            id: "b",
            text: "The brain cannot store positive social memories.",
            isCorrect: false,
            explanation:
              "Positive memories are stored normally, but threat cues receive priority attention.",
          },
        ],
      },
      {
        id: "sc-rej-3",
        dilemma:
          "What does Woo et al. (2014) add to our understanding of 'social pain'?",
        options: [
          {
            id: "a",
            text: "Social and physical pain share gross brain regions but have distinct fine-grained neural patterns.",
            isCorrect: true,
            explanation:
              "Spot on. It's a classic example of why scientific nuance matters beyond pop-psych headlines.",
          },
          {
            id: "b",
            text: "Social rejection causes zero activity in the anterior insula.",
            isCorrect: false,
            explanation:
              "Both studies observe insula activation; the debate is about whether the underlying neural code is identical.",
          },
        ],
      },
    ],
  },
  {
    id: "lesson-freeze-response",
    pillarId: "pillar-altered-states",
    slug: "the-freeze-response-why-threat-can-paralyze-you",
    title: "The Freeze Response: Why Threat Can Paralyze You",
    curiosityHook:
      "You always imagined you would fight back or run—so why, in a moment of shock or confrontation, did your voice vanish and your legs turn to lead?",
    evidenceTier: "ESTABLISHED_CONSENSUS",
    readingMinutes: 6,
    status: "published",
    createdAt: "2026-01-13T09:00:00.000Z",
    storyStage: {
      scene:
        "Someone suddenly raises their voice at you in public, or a car swerves dangerously close on the road. You know the 'right' thing to say or do a minute later—yet in the actual second it happens, you go completely still, your mind blanks out, and words won't form.",
      question:
        "What is actually happening when a human freezes under acute threat?",
      options: [
        {
          id: "opt-1",
          label: "Cowardice or a lack of willpower.",
          isCorrect: false,
          feedback:
            "Freezing is an involuntary, brainstem-mediated defensive state—never a moral choice or personality flaw.",
        },
        {
          id: "opt-2",
          label: "Simultaneous sympathetic readiness and parasympathetic braking—an evolutionary 'pause and assess' or tonic immobility state.",
          isCorrect: true,
          feedback:
            "Correct. In attentive freezing, both accelerators and brakes press down at once (heart rate can even decelerate briefly while muscles tense), optimizing sensory intake before action or conserving energy if escape looks impossible.",
        },
        {
          id: "opt-3",
          label: "Your brain shuts off all sensory input so you don't notice the event.",
          isCorrect: false,
          feedback:
            "In initial attentive freeze, sensory vigilance is actually heightened; only in extreme inescapable trauma does dissociative shutdown occur.",
        },
      ],
    },
    coreExplanation: {
      psychologicalMechanism: {
        title: "The Defensive Cascade: Freeze Is Not Failure",
        summary:
          "Animals—including humans—don't just have 'fight or flight.' When threat is ambiguous, sudden, or inescapable, the nervous system enters attentive freezing (immobility to avoid detection and scan for exits) or, under overwhelming threat, tonic immobility and dissociation.",
        keyShift:
          "Self-blame after freezing ('Why didn't I just speak up?') ignores that prefrontal speech centers temporarily go offline when brainstem defense circuits take the wheel.",
      },
      biologicalTrigger: {
        title: "Periaqueductal Gray & Dual Autonomic Co-Activation",
        summary:
          "The amygdala activates the ventrolateral Periaqueductal Gray (vlPAG), which coordinates motor arrest and vagal-sympathetic co-activation—holding the body coiled like a spring or dropping metabolic demand under extreme overwhelm.",
        circuit: "Central Amygdala → Ventrolateral PAG → Brainstem Motor & Vagal Nuclei",
        neurotransmitters: ["ACETYLCHOLINE", "NOREPINEPHRINE", "ENDOGENOUS OPIOIDS"],
        latency: "+80ms–250ms defensive arrest",
      },
    },
    depthDrawers: {
      underTheHood: {
        circuits: [
          "Periaqueductal Gray (PAG) — dorsal (fight/flight) vs. ventrolateral (freeze/immobility)",
          "Broca's area & dorsolateral PFC down-regulation during high-threat arousal",
          "Dorsal motor nucleus of the vagus mediating defensive bradycardia",
        ],
        neurochemistry: [
          {
            name: "Acetylcholine (Vagal)",
            role: "Applies a rapid brake on heart rate during attentive freezing ('fear bradycardia').",
          },
          {
            name: "Endogenous Opioids",
            role: "Released during extreme immobility to blunt pain and induce emotional numbing.",
          },
        ],
        evolutionaryPurpose:
          "Predators track motion. Freezing reduces visibility, sharpens auditory/visual scanning, and prevents wasted energy when fighting is futile.",
      },
      everydayMirrors: {
        relationships:
          "Going completely blank during an intense conflict ('stonewalling' from overwhelm rather than coldness) because your PFC went offline.",
        collegeOrWork:
          "Being put on the spot by an aggressive question and losing access to facts you know cold.",
        socialSituations:
          "Witnessing an unexpected confrontation and finding yourself rooted in place for several seconds.",
      },
      labEvidence: {
        confidence: "ESTABLISHED_CONSENSUS",
        confidenceSummary:
          "Attentive freezing, fear bradycardia, and PAG-mediated tonic immobility are well-established across mammalian neurobiology and human psychophysiology.",
        studies: [
          {
            citation: "Roelofs, Philosophical Transactions of the Royal Society B (2017)",
            finding:
              "Mapped human freeze responses to amygdala–PAG–vagal co-activation that optimizes threat perception and action preparation.",
            year: 2017,
          },
          {
            citation: "Kozlowska et al., Harvard Review of Psychiatry (2015)",
            finding:
              "Detailed the defense cascade from arousal and freeze to tonic immobility and dissociative shutdown.",
            year: 2015,
          },
        ],
      },
    },
    scenarios: [
      {
        id: "sc-frz-1",
        dilemma:
          "After a tense confrontation where you froze and stayed silent, you feel ashamed for hours afterward. What helps recalibrate?",
        options: [
          {
            id: "a",
            text: "Recognize it as brainstem PAG arrest, discharge tension with gentle movement, and separate reflex from character.",
            isCorrect: true,
            explanation:
              "Correct. Understanding tonic immobility removes secondary shame, and gentle somatic movement signals to the nervous system that the threat has passed.",
          },
          {
            id: "b",
            text: "Rehearse the argument aggressively until you feel angry enough.",
            isCorrect: false,
            explanation:
              "Ruminative rehearsal keeps the sympathetic-dorsal loop active without restoring prefrontal flexibility.",
          },
        ],
      },
      {
        id: "sc-frz-2",
        dilemma:
          "During a sudden alarm, why can your heart rate briefly dip before racing?",
        options: [
          {
            id: "a",
            text: "Attentive freezing pairs sympathetic muscle tension with a brief vagal brake ('fear bradycardia') to steady sensory intake.",
            isCorrect: true,
            explanation:
              "Yes. That brief pause steadies visual and auditory processing before fight or flight.",
          },
          {
            id: "b",
            text: "The heart briefly stops receiving electrical signals.",
            isCorrect: false,
            explanation:
              "It is active parasympathetic modulation via the vagus nerve, not electrical failure.",
          },
        ],
      },
      {
        id: "sc-frz-3",
        dilemma:
          "When someone goes quiet and stares blankly during an emotional argument, what might be happening physiologically?",
        options: [
          {
            id: "a",
            text: "Dorsal/PAG overwhelm has temporarily suppressed Broca's area and executive speech.",
            isCorrect: true,
            explanation:
              "Accurate. A short 20-minute somatic cooldown often restores prefrontal speech far better than pressing harder.",
          },
          {
            id: "b",
            text: "They are calculating a manipulative response.",
            isCorrect: false,
            explanation:
              "Assuming malice during physiological shutdown escalates relational conflict unnecessarily.",
          },
        ],
      },
    ],
  },
];

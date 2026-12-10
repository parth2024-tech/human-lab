export interface MythEntry {
  id: string;
  slug: string;
  mythTitle: string;
  yearCollapsed: string;
  viralClaim: string;
  whyItSpread: string;
  whyItCollapsed: string;
  whatIsTrueInstead: string;
}

export const SEED_MYTH_GRAVEYARD: MythEntry[] = [
  {
    id: "myth-power-posing",
    slug: "power-posing",
    mythTitle: "Power Posing (2 Minutes = Confidence & Testosterone)",
    yearCollapsed: "2015–2017",
    viralClaim:
      "Standing like a superhero for two minutes raises testosterone by 20%, drops cortisol by 25%, and makes you more likely to win a job offer.",
    whyItSpread:
      "It was a 2010 TED Talk sensation—effortless, empowering, and promised instant hormonal confidence before interviews.",
    whyItCollapsed:
      "Ranehill et al. (2015, N=200) and a 2017 multi-lab pre-registered replication found zero reliable effect on testosterone, cortisol, or actual risk-taking. Original lead author Dana Carney publicly disavowed the hormonal claim.",
    whatIsTrueInstead:
      "Open posture can make you *feel* slightly more self-assured subjectively, but it does not measurably rewire your endocrine hormones.",
  },
  {
    id: "myth-stanford-prison",
    slug: "stanford-prison-experiment",
    mythTitle: "The Stanford Prison Experiment",
    yearCollapsed: "2018",
    viralClaim:
      "Put ordinary college students in a mock prison and they will spontaneously turn into sadistic guards within days purely due to social roles.",
    whyItSpread:
      "It told a dramatic, unforgettable story about human nature and evil that fit cleanly into intro-psych textbooks for decades.",
    whyItCollapsed:
      "Archival recordings uncovered by Thibault Le Texier (2018) revealed guards were explicitly coached by researchers to be tough, and key prisoners later admitted faking breakdowns to leave early.",
    whatIsTrueInstead:
      "Situations and authority *do* bend behavior (as Asch and Milgram showed), but the Stanford Prison setup suffered from heavy demand characteristics rather than spontaneous role-induced sadism.",
  },
  {
    id: "myth-vak-learning-styles",
    slug: "vak-learning-styles",
    mythTitle: "VAK Learning Styles (Visual / Auditory / Kinesthetic)",
    yearCollapsed: "2009",
    viralClaim:
      "If you are a 'Visual Learner,' you learn dramatically better when taught visually—and worse when taught by listening.",
    whyItSpread:
      "It feels intuitive, flattering, and gives teachers and students a neat personality label.",
    whyItCollapsed:
      "Pashler et al. (2009) and Rogowsky et al. (2015) reviewed controlled crossover experiments and found zero evidence that matching instruction to a preferred 'style' improves test performance.",
    whatIsTrueInstead:
      "Everyone learns best when the *modality matches the material* (e.g., diagrams for anatomy, audio for pronunciation) plus active retrieval practice.",
  },
  {
    id: "myth-10-percent-brain",
    slug: "ten-percent-brain",
    mythTitle: '"We Only Use 10% of Our Brains"',
    yearCollapsed: "1990s–Present",
    viralClaim:
      "90% of your brain sits idle like unused storage, waiting for a pill or hack to unlock superhuman IQ.",
    whyItSpread:
      "Self-help books and sci-fi movies (*Limitless*, *Lucy*) loved the idea of effortless untapped genius.",
    whyItCollapsed:
      "fMRI and PET scans show virtually every brain region is active across a normal day—even during sleep. Moreover, the brain consumes ~20% of your body's energy; evolution would never maintain 90% dead weight.",
    whatIsTrueInstead:
      "You use 100% of your brain, just not all neurons firing at maximum simultaneously—which would be a seizure.",
  },
  {
    id: "myth-marshmallow-test",
    slug: "marshmallow-test-nuance",
    mythTitle: "The Marshmallow Test (Pure Willpower = Life Success)",
    yearCollapsed: "2018",
    viralClaim:
      "A 4-year-old's ability to resist eating one marshmallow for 15 minutes predicts their adult SAT scores and income purely through innate willpower.",
    whyItSpread:
      "It offered a simple, cute test of 'grit' that seemed to predict destiny.",
    whyItCollapsed:
      "Watts, Duncan & Quan (2018) replicated the study with 900+ diverse children and found that once family income, home stability, and early cognitive environment were controlled for, the marshmallow-wait correlation shrank by more than half.",
    whatIsTrueInstead:
      "Waiting for a second marshmallow often reflects *trust that adults will actually deliver*—a rational adaptation to environmental stability, not just raw willpower.",
  },
];

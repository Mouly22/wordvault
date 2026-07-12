export interface WordBreakdown {
  prefix: { part: string; meaning: string; origin: string; family: string[] } | null;
  root: { part: string; meaning: string; origin: string; family: string[] };
  suffix: { part: string; meaning: string; origin: string; family: string[] } | null;
  literal_meaning: string;
  etymology_story: string;
  memory_hook: string;
}

export interface WordFamily {
  word: string;
  type: string;
  meaning: string;
}

export interface Etymology {
  word_breakdown: WordBreakdown;
  word_family: WordFamily[];
}

export const etymologyData: Record<string, Etymology> = {
  abate: {
    word_breakdown: {
      prefix: { part: "a-", meaning: "toward, to", origin: "Old French", family: ["ashore", "arise", "afloat"] },
      root: { part: "bat", meaning: "to beat down, reduce", origin: "Old French battre (to beat)", family: ["combat", "debate", "rebate"] },
      suffix: null,
      literal_meaning: "to beat down toward nothing",
      etymology_story: "From Old French 'abatre' meaning to beat down or knock down, combining 'a-' (toward) and 'battre' (to beat). It entered English in the 14th century describing storms, floods, and pain that lose their force.",
      memory_hook: "Picture a BATTER swinging at a storm — each swing makes the storm weaker. The storm literally gets 'beaten down.' A-BAT-e: you bat at it until it fades."
    },
    word_family: [
      { word: "abatement", type: "noun", meaning: "a reduction or decrease in intensity" },
      { word: "unabated", type: "adjective", meaning: "without any reduction in intensity" },
      { word: "abating", type: "verb (present participle)", meaning: "becoming less intense" }
    ]
  },

  aberrant: {
    word_breakdown: {
      prefix: { part: "ab-", meaning: "away from", origin: "Latin", family: ["abnormal", "absent", "abduct"] },
      root: { part: "err", meaning: "to wander, to stray", origin: "Latin errare", family: ["error", "errant", "erratic"] },
      suffix: { part: "-ant", meaning: "one who does; characterized by", origin: "Latin", family: ["dominant", "servant", "relevant"] },
      literal_meaning: "one who wanders away from the path",
      etymology_story: "From Latin 'aberrantem,' the present participle of 'aberrare' — to wander away from the right path. The Romans used it both for physical wandering and moral deviation, and it arrived in English via Late Latin in the 19th century.",
      memory_hook: "An ABERRANT person took a WRONG TURN and keeps wandering — they've gone 'AB-' (away) from where ERR-yone else is going. They ERR-antly strayed off the path."
    },
    word_family: [
      { word: "aberrance", type: "noun", meaning: "the quality of being aberrant" },
      { word: "aberration", type: "noun", meaning: "a departure from what is normal or expected" },
      { word: "aberrantly", type: "adverb", meaning: "in an aberrant manner" }
    ]
  },

  abeyance: {
    word_breakdown: {
      prefix: { part: "a-", meaning: "toward, in a state of", origin: "Old French", family: ["afoot", "afire", "abed"] },
      root: { part: "beance", meaning: "gaping, open expectation", origin: "Old French baer/beer (to gape, yawn, await)", family: ["bay", "baying"] },
      suffix: { part: "-ance", meaning: "state or condition of", origin: "French/Latin", family: ["reliance", "balance", "enance"] },
      literal_meaning: "in a state of open, gaping expectation",
      etymology_story: "From Anglo-French 'abeiance,' from Old French 'beer' meaning to gape wide open with expectation — like a mouth held open, waiting. Originally a legal term for an estate with no current heir, suspended and waiting for a rightful claim.",
      memory_hook: "Think of someone yawning (gaping) while they WAIT — their mouth is hanging open in a-BAY-ance, just baying at the moon until something happens. The open mouth = open, unresolved status."
    },
    word_family: [
      { word: "in abeyance", type: "phrase", meaning: "temporarily suspended or set aside" }
    ]
  },

  abscond: {
    word_breakdown: {
      prefix: { part: "abs-", meaning: "away, apart", origin: "Latin", family: ["absent", "abstain", "abstract"] },
      root: { part: "cond", meaning: "to hide, to put away", origin: "Latin condere (to hide, store)", family: ["recondite", "abscond"] },
      suffix: null,
      literal_meaning: "to hide oneself away",
      etymology_story: "From Latin 'abscondere' — to hide away or conceal oneself — combining 'abs-' (away) and 'condere' (to hide or store). The Romans used it for things hidden in a storeroom; English adopted it to mean fleeing to hide from the authorities.",
      memory_hook: "To ABSCOND is to AB-SCOND-ition yourself out of there! Picture a cartoon thief stuffing bags of cash into their coat (CONDensing their loot) and sprinting away — AB-SCONDING with the goods."
    },
    word_family: [
      { word: "absconder", type: "noun", meaning: "one who absconds" },
      { word: "absconded", type: "verb (past tense)", meaning: "fled secretly to escape detection" },
      { word: "absconding", type: "verb (present participle)", meaning: "leaving secretly and hurriedly" }
    ]
  },

  abstemious: {
    word_breakdown: {
      prefix: { part: "abs-", meaning: "away from, without", origin: "Latin", family: ["abstain", "absent", "abstinence"] },
      root: { part: "tem", meaning: "strong drink, intoxicating beverage", origin: "Latin temetum (strong drink)", family: ["abstemia"] },
      suffix: { part: "-ious", meaning: "characterized by, full of", origin: "Latin", family: ["ambitious", "cautious", "curious"] },
      literal_meaning: "characterized by staying away from strong drink",
      etymology_story: "From Latin 'abstemius,' combining 'abs-' (away from) and 'temetum' (strong drink, wine). The Romans used this specifically for those who refused wine; it later expanded to mean restraint in food and all earthly pleasures.",
      memory_hook: "ABSTEMIOUS is famous for containing all five vowels in order (a-e-i-o-u) — just like an abstemious person, it takes exactly what it needs and nothing more. Very orderly, very restrained. A, B, STEM, I, OUS."
    },
    word_family: [
      { word: "abstemiously", type: "adverb", meaning: "in an abstemious manner" },
      { word: "abstemiousness", type: "noun", meaning: "the practice of moderation in eating and drinking" },
      { word: "abstain", type: "verb", meaning: "to deliberately refrain from something (related root)" }
    ]
  },

  admonish: {
    word_breakdown: {
      prefix: { part: "ad-", meaning: "to, toward", origin: "Latin", family: ["advance", "admit", "adhere"] },
      root: { part: "mon", meaning: "to warn, remind, advise", origin: "Latin monere (to warn)", family: ["monitor", "monument", "premonition"] },
      suffix: { part: "-ish", meaning: "to do or cause (verbal suffix)", origin: "Old French", family: ["nourish", "flourish", "demolish"] },
      literal_meaning: "to direct a warning toward someone",
      etymology_story: "From Old French 'amonester,' from Latin 'admonere' — to warn or remind someone. 'Mon-' comes from the same root as 'mentor' and 'monitor,' both of which carry the sense of a guiding, watchful reminder.",
      memory_hook: "To ADMONISH is to ADD a MONitor to someone — like installing a little warning light on their dashboard. It's a firm but not crushing reminder: 'Hey, think twice!' The monitor (mon) directs you back on track."
    },
    word_family: [
      { word: "admonishment", type: "noun", meaning: "a gentle but serious warning or reprimand" },
      { word: "admonition", type: "noun", meaning: "a formal caution or warning" },
      { word: "admonitory", type: "adjective", meaning: "serving as a warning or reprimand" }
    ]
  },

  adulterate: {
    word_breakdown: {
      prefix: { part: "ad-", meaning: "to, toward", origin: "Latin", family: ["adapt", "adhere", "advance"] },
      root: { part: "alter", meaning: "other, different", origin: "Latin alter (other)", family: ["alter", "alternate", "alteration"] },
      suffix: { part: "-ate", meaning: "to cause or perform an action", origin: "Latin", family: ["educate", "create", "separate"] },
      literal_meaning: "to make into something other than what it is",
      etymology_story: "From Latin 'adulterare,' combining 'ad-' (toward) and 'alter' (other) — meaning to corrupt by making something into something other than itself. It first appeared in English in the 1500s relating to corruption of substances like food, currency, and medicine.",
      memory_hook: "ADULTERATE has ADULTER in it — an adulterer corrupts a marriage by bringing in a third party. Similarly, to adulterate is to corrupt something pure by sneaking in something foreign that doesn't belong there."
    },
    word_family: [
      { word: "adulteration", type: "noun", meaning: "the act of making something impure by adding inferior substances" },
      { word: "adulterated", type: "adjective", meaning: "made impure through the addition of foreign material" },
      { word: "adulterant", type: "noun", meaning: "a substance used to adulterate another" }
    ]
  },

  aesthetic: {
    word_breakdown: {
      prefix: null,
      root: { part: "aesthet", meaning: "to perceive, to feel", origin: "Greek aisthētikos (of sense perception)", family: ["anesthesia", "synesthesia"] },
      suffix: { part: "-ic", meaning: "relating to, characterized by", origin: "Greek/Latin", family: ["electric", "ironic", "comic"] },
      literal_meaning: "relating to sensory perception and beauty",
      etymology_story: "From Greek 'aisthētikos,' meaning 'of or for perception' — from 'aisthanesthai,' to perceive. The word entered philosophy through German philosopher Alexander Baumgarten in 1750, who coined 'aesthetics' to describe the formal study of beauty and taste.",
      memory_hook: "AESTHETIC = A SENSE THESIS. It's literally the study of what you SENSE — what hits your eyes, ears, and soul and says 'beautiful.' If it makes your senses tingle, it has aesthetic. Note: an-ESTHE-sia (numbing sensation) shares the same root — opposite ends of the sensing spectrum."
    },
    word_family: [
      { word: "aesthetics", type: "noun", meaning: "the branch of philosophy dealing with beauty and taste" },
      { word: "aesthetically", type: "adverb", meaning: "in a way that is visually or artistically pleasing" },
      { word: "aesthete", type: "noun", meaning: "a person with refined appreciation of beauty" }
    ]
  },

  aggregate: {
    word_breakdown: {
      prefix: { part: "ag-", meaning: "to, toward (variant of ad-)", origin: "Latin", family: ["aggravate", "aggrieve", "aggressor"] },
      root: { part: "greg", meaning: "flock, herd, group", origin: "Latin grex/gregis (flock)", family: ["gregarious", "congregate", "segregate"] },
      suffix: { part: "-ate", meaning: "to perform an action; a state", origin: "Latin", family: ["separate", "locate", "generate"] },
      literal_meaning: "to bring together into a flock or group",
      etymology_story: "From Latin 'aggregare' — to add to a flock. The root 'greg' (flock or herd) shows up in 'congregation' (a gathered flock of worshippers) and 'gregarious' (flock-loving). An aggregate is literally things 'flocked together' into a single collective whole.",
      memory_hook: "AGGREGATE = A GREGARIOUS meeting of parts. Think of a herd of sheep (GREG = flock) all GATHERED together — that collective flock is your aggregate total. Everything herded into one number."
    },
    word_family: [
      { word: "aggregation", type: "noun", meaning: "a collection of distinct things gathered into a whole" },
      { word: "aggregated", type: "adjective", meaning: "combined into a single total" },
      { word: "aggregator", type: "noun", meaning: "a tool or entity that collects and combines information" }
    ]
  },

  alacrity: {
    word_breakdown: {
      prefix: null,
      root: { part: "alacr", meaning: "lively, brisk, eager", origin: "Latin alacer (lively, eager, cheerful)", family: ["alacritous"] },
      suffix: { part: "-ity", meaning: "quality or state of", origin: "Latin", family: ["clarity", "gravity", "brevity"] },
      literal_meaning: "the quality of being lively and eager",
      etymology_story: "Straight from Latin 'alacritas,' meaning liveliness and eagerness. The root 'alacer' means lively, brisk, and cheerful — the same root that gives Italian music its 'allegro' tempo marking, meaning lively and quick.",
      memory_hook: "ALACRITY sounds like 'A-LACK-RITY' — but someone with alacrity has NO LACK of eagerness! They spring up immediately, no lag, no hesitation. Pure cheerful speed — like the opposite of reluctance."
    },
    word_family: [
      { word: "alacritous", type: "adjective", meaning: "showing cheerful, brisk eagerness" }
    ]
  },

  alleviate: {
    word_breakdown: {
      prefix: { part: "al-", meaning: "to, toward (variant of ad-)", origin: "Latin", family: ["allot", "allocate", "allure"] },
      root: { part: "lev", meaning: "light, to lift", origin: "Latin levis (light) / levare (to lift)", family: ["levitate", "elevator", "lever", "levity"] },
      suffix: { part: "-ate", meaning: "to cause or perform", origin: "Latin", family: ["elevate", "levitate", "innovate"] },
      literal_meaning: "to lift the weight toward lightness",
      etymology_story: "From Latin 'alleviare' — to lighten or lift. The root 'lev' meaning light (not heavy) also gives us 'elevator' (something that lifts), 'levitate' (to float upward), 'lever' (a tool that lifts weight), and 'levity' (lightness of mood).",
      memory_hook: "ALLEVIATE = A LEVITATING weight. Imagine your pain as a heavy boulder — when you alleviate it, it LEVITATES up and floats away. Al-LEVI-ate: let it lift! The LEV root is your clue: anything that gets lighter is being alleviated."
    },
    word_family: [
      { word: "alleviation", type: "noun", meaning: "the act of providing partial relief from pain or difficulty" },
      { word: "alleviator", type: "noun", meaning: "something or someone that alleviates" },
      { word: "alleviated", type: "adjective", meaning: "made less severe or intense" }
    ]
  },

  amalgamate: {
    word_breakdown: {
      prefix: null,
      root: { part: "amalgam", meaning: "a soft mixture; an alloy of mercury with another metal", origin: "Medieval Latin amalgama, possibly from Greek malagma (softening agent)", family: ["amalgam", "amalgamation"] },
      suffix: { part: "-ate", meaning: "to cause or perform an action", origin: "Latin", family: ["separate", "integrate", "create"] },
      literal_meaning: "to form into a soft, blended mixture",
      etymology_story: "From 'amalgam,' a term used by medieval alchemists for the soft alloy formed when mercury merges with another metal — possibly from Greek 'malagma' (a softening substance). 'Amalgamate' entered English in the 1600s meaning to blend distinct things into one unified whole.",
      memory_hook: "Think A MAL-GAME: when two rival game teams AMALGAMATE, they merge their rosters into one super-team. Or think of dental amalgam fillings — made by mixing metals together into one seamless material. Blend until indistinguishable."
    },
    word_family: [
      { word: "amalgamation", type: "noun", meaning: "the process or result of merging two things into one" },
      { word: "amalgam", type: "noun", meaning: "a blend or mixture of different elements" },
      { word: "amalgamated", type: "adjective", meaning: "combined into a single unified body" }
    ]
  },

  ambiguous: {
    word_breakdown: {
      prefix: { part: "ambi-", meaning: "both, on both sides", origin: "Latin", family: ["ambidextrous", "ambivalent", "ambient"] },
      root: { part: "ig", meaning: "to drive, to lead", origin: "Latin agere (to drive, act)", family: ["agile", "agent", "navigate"] },
      suffix: { part: "-ous", meaning: "having the quality of", origin: "Latin", family: ["dangerous", "nervous", "famous"] },
      literal_meaning: "driven in both directions at once",
      etymology_story: "From Latin 'ambiguus' — meaning going both ways, from 'ambi-' (both) and 'agere' (to drive). Something ambiguous is being pulled in two directions simultaneously, making it impossible to tell which way it means to go.",
      memory_hook: "AMBI = both (like an AMBIdextrous person using BOTH hands equally well). If something is ambiguous, it's pointing BOTH ways at once — you can't tell which direction it means. Ambi-GUOUS: which way are you GOING? No one knows!"
    },
    word_family: [
      { word: "ambiguity", type: "noun", meaning: "the quality of being open to more than one interpretation" },
      { word: "ambiguously", type: "adverb", meaning: "in a way that is unclear or has multiple meanings" },
      { word: "unambiguous", type: "adjective", meaning: "having only one possible meaning; perfectly clear" }
    ]
  },

  ambivalence: {
    word_breakdown: {
      prefix: { part: "ambi-", meaning: "both, on both sides", origin: "Latin", family: ["ambiguous", "ambidextrous", "ambient"] },
      root: { part: "val", meaning: "strength, worth, power", origin: "Latin valere (to be strong, to be worth)", family: ["value", "valid", "valiant", "prevalent"] },
      suffix: { part: "-ence", meaning: "state or quality of", origin: "Latin", family: ["confidence", "patience", "silence"] },
      literal_meaning: "having equal strength pulling in both directions",
      etymology_story: "Coined in 1910 by Swiss psychiatrist Eugen Bleuler from Latin 'ambi-' (both) and 'valentia' (strength). He used it to describe the equal emotional pull toward opposite feelings — love and hate, desire and revulsion — both present at once with equal force.",
      memory_hook: "AMBI-VALENCE: two equally VALID feelings fighting for the same space. Imagine a perfectly balanced scale — that's your heart during ambivalence. Two weights of equal VALue on opposite ends, and the needle won't budge."
    },
    word_family: [
      { word: "ambivalent", type: "adjective", meaning: "having mixed or contradictory feelings about something" },
      { word: "ambivalently", type: "adverb", meaning: "in a conflicted or undecided manner" }
    ]
  },

  ameliorate: {
    word_breakdown: {
      prefix: { part: "a-", meaning: "to, toward", origin: "French", family: ["amend", "avert", "arise"] },
      root: { part: "melior", meaning: "better", origin: "Latin melior (better, comparative of bonus)", family: ["meliorate", "meliorism"] },
      suffix: { part: "-ate", meaning: "to cause or perform", origin: "Latin", family: ["create", "separate", "elevate"] },
      literal_meaning: "to cause to become better",
      etymology_story: "From French 'améliorer,' from Latin 'meliorare' (to make better), rooted in 'melior' (better). The same root underlies 'meliorate' and 'meliorism' — the philosophical belief that the world can be made progressively better through human effort.",
      memory_hook: "AMELIORATE: imagine EMILY the RATER — she reviews things and always looks for ways to make them better. A-MELIO-RATE it: push it up the ratings scale. If a situation needs ameliorating, Emily would say: 'We can do better.'"
    },
    word_family: [
      { word: "amelioration", type: "noun", meaning: "the act of making something bad less severe or more tolerable" },
      { word: "ameliorative", type: "adjective", meaning: "tending to improve a difficult situation" },
      { word: "ameliorated", type: "adjective", meaning: "made better or more tolerable" }
    ]
  },

  anachronism: {
    word_breakdown: {
      prefix: { part: "ana-", meaning: "back, against, up", origin: "Greek", family: ["anagram", "anatomy", "analogy"] },
      root: { part: "chron", meaning: "time", origin: "Greek chronos (time)", family: ["chronology", "chronicle", "synchronize", "chronic"] },
      suffix: { part: "-ism", meaning: "practice, system, or condition", origin: "Greek/Latin", family: ["mechanism", "criticism", "organism"] },
      literal_meaning: "something going against the natural flow of time",
      etymology_story: "From Greek 'anachronismos' — 'ana-' (back, against) + 'chronos' (time) + '-ismos.' Originally used by scholars to flag dating errors in historical texts. It then expanded to describe anything that belongs to a different era and looks out of place in its current setting.",
      memory_hook: "An ANACHRONISM is ANTI-CHRON (against time) — like spotting a smartphone in a medieval painting. ANNA CHRON is a time-traveler who keeps showing up in the wrong century, wearing armor to a tech conference."
    },
    word_family: [
      { word: "anachronistic", type: "adjective", meaning: "belonging to or appropriate for a different time period" },
      { word: "anachronistically", type: "adverb", meaning: "in a way that is out of its proper historical time" },
      { word: "anachronize", type: "verb", meaning: "to assign something to the wrong historical period" }
    ]
  },

  analogous: {
    word_breakdown: {
      prefix: { part: "ana-", meaning: "according to, in proportion", origin: "Greek", family: ["analysis", "anatomy", "anagram"] },
      root: { part: "log", meaning: "ratio, word, reason", origin: "Greek logos (reason, proportion, word)", family: ["logic", "analogy", "dialogue", "catalogue"] },
      suffix: { part: "-ous", meaning: "having the quality of", origin: "Latin", family: ["famous", "nervous", "generous"] },
      literal_meaning: "having a proportional relationship; reasoning in proportion",
      etymology_story: "From Greek 'analogos' — 'in due proportion,' from 'ana-' (according to) and 'logos' (ratio, proportion). Ancient Greek mathematicians used this for proportional relationships (A:B = C:D) before it expanded to mean any functional or structural similarity.",
      memory_hook: "ANALOGOUS = the word ANALOGY wearing a fancy suit. Something analogous IS the basis of an analogy — it's similar in function or structure the way analogies are similar. A:B :: X:Y means A is analogous to X."
    },
    word_family: [
      { word: "analogy", type: "noun", meaning: "a comparison between two things based on their structural similarity" },
      { word: "analogously", type: "adverb", meaning: "in a similar or corresponding manner" },
      { word: "analog", type: "noun/adjective", meaning: "something analogous to another; relating to continuous rather than digital signals" }
    ]
  },

  anarchy: {
    word_breakdown: {
      prefix: { part: "an-", meaning: "without, not", origin: "Greek", family: ["anaerobic", "anemia", "anonymous"] },
      root: { part: "arch", meaning: "ruler, chief, beginning", origin: "Greek arkhē (rule, government)", family: ["monarch", "oligarch", "patriarch", "hierarchy"] },
      suffix: { part: "-y", meaning: "state, condition, quality", origin: "Greek/Latin", family: ["democracy", "harmony", "heresy"] },
      literal_meaning: "the state of having no ruler",
      etymology_story: "From Greek 'anarkhia' — 'an-' (without) + 'arkhos' (ruler). The Greeks used 'arkhē' to mean both the beginning of things and the power to rule — an anarchic state has neither guiding principle nor governing authority to bring order.",
      memory_hook: "ANARCHY = AN (no) + ARCHY (ruler). No ARCH-y — no king, no bishop, no patriarch at the top of the hierarchy. Think of cutting the head off a monarchy — AN-ARCHY, headless and chaotic."
    },
    word_family: [
      { word: "anarchist", type: "noun", meaning: "a person who advocates for the abolition of government" },
      { word: "anarchism", type: "noun", meaning: "the political philosophy advocating self-governance without authority" },
      { word: "anarchic", type: "adjective", meaning: "in a state of disorder without controlling authority" }
    ]
  },

  anomalous: {
    word_breakdown: {
      prefix: { part: "an-", meaning: "without, not", origin: "Greek", family: ["anarchy", "anonymous", "anemia"] },
      root: { part: "omal", meaning: "same, even, regular", origin: "Greek homalos (even, uniform), from homos (same)", family: ["anomaly", "homologous"] },
      suffix: { part: "-ous", meaning: "having the quality of", origin: "Latin", family: ["famous", "enormous", "curious"] },
      literal_meaning: "not even or regular; departing from uniformity",
      etymology_story: "From Greek 'anōmalos' — 'an-' (not) + 'homalos' (even, regular). The Greek root 'homalos' is related to 'homos' (same), meaning anomalous things break the pattern of sameness and evenness that defines normalcy and expectation.",
      memory_hook: "ANOMALOUS = AN (not) + OMAL (normal/even). Picture a perfectly straight line of cookies, and one wildly misshapen one — that ANOMALOUS cookie refused to be normal (omalo). It's the outlier that breaks the pattern."
    },
    word_family: [
      { word: "anomaly", type: "noun", meaning: "something that deviates from what is standard or expected" },
      { word: "anomalously", type: "adverb", meaning: "in an irregular or unexpectedly different manner" },
      { word: "anomalism", type: "noun", meaning: "the quality or condition of being anomalous" }
    ]
  },

  antipathy: {
    word_breakdown: {
      prefix: { part: "anti-", meaning: "against, opposed to", origin: "Greek", family: ["antibiotic", "antidote", "antisocial"] },
      root: { part: "path", meaning: "feeling, suffering, experience", origin: "Greek pathos (feeling, suffering)", family: ["empathy", "sympathy", "apathy", "pathetic"] },
      suffix: { part: "-y", meaning: "state or condition", origin: "Greek", family: ["apathy", "sympathy", "empathy"] },
      literal_meaning: "feeling against; a contrary or opposing feeling",
      etymology_story: "From Greek 'antipatheia' — 'anti-' (against) + 'pathos' (feeling). Ancient Greeks used this to describe things naturally opposed to each other, like fire and water. Over time it narrowed to describe strong, settled personal dislike.",
      memory_hook: "ANTI-PATHY: feeling AGAINST. If SYMPATHY is feeling WITH someone (sym = together), ANTIPATHY is feeling AGAINST them. Your gut recoils — like magnetic poles pointing away from each other. Repelled before they even open their mouth."
    },
    word_family: [
      { word: "antipathetic", type: "adjective", meaning: "having or showing strong dislike or aversion" },
      { word: "antipathetically", type: "adverb", meaning: "with strong instinctive aversion" }
    ]
  },

  apathy: {
    word_breakdown: {
      prefix: { part: "a-", meaning: "without, not", origin: "Greek", family: ["anonymous", "atheist", "atypical"] },
      root: { part: "path", meaning: "feeling, suffering", origin: "Greek pathos (feeling)", family: ["sympathy", "empathy", "antipathy", "pathetic"] },
      suffix: { part: "-y", meaning: "state or condition", origin: "Greek", family: ["antipathy", "sympathy", "empathy"] },
      literal_meaning: "without feeling; absence of emotion",
      etymology_story: "From Greek 'apatheia' — 'a-' (without) + 'pathos' (feeling). Ironically, the Stoic philosophers prized apatheia as a virtue — freedom from disruptive passions. Only later did it gain the negative English connotation of listless indifference.",
      memory_hook: "A-PATHY: without PATH-os (feeling). Imagine someone watching the world fall apart around them — total blank stare, zero reaction. Their emotional PATH is a dead end. They've lost the path to caring about anything."
    },
    word_family: [
      { word: "apathetic", type: "adjective", meaning: "showing or feeling no interest, enthusiasm, or concern" },
      { word: "apathetically", type: "adverb", meaning: "with complete indifference and lack of motivation" }
    ]
  },

  appease: {
    word_breakdown: {
      prefix: { part: "ap-", meaning: "to, toward (variant of ad-)", origin: "Latin/Old French", family: ["approach", "appear", "appoint"] },
      root: { part: "peas", meaning: "peace", origin: "Old French pais (peace), from Latin pax/pacis", family: ["peace", "pacify", "pacifist", "pacific"] },
      suffix: null,
      literal_meaning: "to bring toward peace; to pacify",
      etymology_story: "From Old French 'apaisier' — 'a-' (toward) + 'pais' (peace). The root 'pax/pacis' is the Latin word for peace, giving us 'Pacific' (the peaceful ocean), 'pacify,' and 'pacifist.' To appease is to move something toward peace — sometimes at the cost of principle.",
      memory_hook: "APPEASE = AP-PEACE. You're APplying PEACE to the situation, like a bandage over a wound. Imagine gently tossing a peace offering into the volcano of someone's anger, hoping it doesn't erupt. AP-PEACE them before it blows."
    },
    word_family: [
      { word: "appeasement", type: "noun", meaning: "the act of appeasing; giving concessions to avoid conflict" },
      { word: "appeaser", type: "noun", meaning: "one who appeases" },
      { word: "appeasable", type: "adjective", meaning: "capable of being pacified or satisfied" }
    ]
  },

  apprise: {
    word_breakdown: {
      prefix: { part: "ap-", meaning: "to, toward", origin: "French", family: ["approach", "approve", "appoint"] },
      root: { part: "pris", meaning: "to take, to seize; to learn", origin: "Old French prendre (to take), from Latin prehendere", family: ["enterprise", "comprise", "surprise"] },
      suffix: { part: "-e", meaning: "(silent verb-forming suffix)", origin: "French", family: [] },
      literal_meaning: "to help someone grasp or take in information",
      etymology_story: "From French 'appris,' past participle of 'apprendre' (to learn, to teach) — itself from Latin 'apprehendere' (to grasp, to learn). To apprise someone is to help them 'grasp' or 'take in' a piece of information they need to know.",
      memory_hook: "To APPRISE is to give someone a mental PRIZE — a valuable gift of information. APPRISE = inform so they can APPRAISE (judge). Don't mix them up: apprise means to tell someone something; appraise means to evaluate it."
    },
    word_family: [
      { word: "apprised", type: "adjective", meaning: "informed or made aware of something" }
    ]
  },

  approbation: {
    word_breakdown: {
      prefix: { part: "ap-", meaning: "to, toward", origin: "Latin", family: ["approve", "appoint", "apply"] },
      root: { part: "prob", meaning: "to test, prove, approve", origin: "Latin probare (to test, to approve)", family: ["prove", "probe", "probation", "approve"] },
      suffix: { part: "-ation", meaning: "act, process, or result of", origin: "Latin", family: ["communication", "formation", "condemnation"] },
      literal_meaning: "the act of being tested and found worthy; official approval",
      etymology_story: "From Latin 'approbationem' — 'ap-' (toward) + 'probare' (to test, to approve). The root 'prob' gives us 'probe' (to test thoroughly), 'probation' (a testing period), and 'prove' (to demonstrate as true). Approbation is the verdict after passing that test: approved.",
      memory_hook: "APPROBATION = APPROVAL in a tuxedo. It has PROB in it, like PROBATION — you've been tested, you've passed, and now you receive the official stamp of approval. Not just a thumbs-up: a formal, enthusiastic endorsement."
    },
    word_family: [
      { word: "approbatory", type: "adjective", meaning: "expressing approval or commendation" },
      { word: "approve", type: "verb", meaning: "to accept or agree with something (related root)" },
      { word: "disapprobation", type: "noun", meaning: "strong moral disapproval" }
    ]
  },

  appropriate: {
    word_breakdown: {
      prefix: { part: "ap-", meaning: "to, toward", origin: "Latin", family: ["apply", "appoint", "approve"] },
      root: { part: "propri", meaning: "one's own, property", origin: "Latin proprius (one's own)", family: ["property", "proper", "proprietary", "proprietor"] },
      suffix: { part: "-ate", meaning: "to perform an action; characterized by", origin: "Latin", family: ["create", "separate", "generate"] },
      literal_meaning: "to make into one's own property; suited to the context",
      etymology_story: "From Latin 'appropriare' — 'ap-' (toward) + 'proprius' (one's own). The same root gives us 'property' (what belongs to you), 'proper' (what belongs in context), and 'proprietor.' As a verb, to appropriate means to claim something as one's own, sanctioned or not.",
      memory_hook: "APPROPRIATE has PROPER inside it! As an adjective: is it PROPER for this situation? As a verb: are you claiming it as your PROPER possession (taking it)? Two meanings from one root: what belongs here / what I'm taking for myself."
    },
    word_family: [
      { word: "appropriation", type: "noun", meaning: "the act of taking for one's own use; an allocation of funds" },
      { word: "appropriately", type: "adverb", meaning: "in a manner suitable to the situation" },
      { word: "inappropriate", type: "adjective", meaning: "not suitable or proper for the context" }
    ]
  },

  arduous: {
    word_breakdown: {
      prefix: null,
      root: { part: "ardu", meaning: "steep, difficult to climb", origin: "Latin arduus (steep, high, difficult)", family: ["arduously", "arduousness"] },
      suffix: { part: "-ous", meaning: "characterized by", origin: "Latin", family: ["famous", "virtuous", "nervous"] },
      literal_meaning: "characterized by being steep and difficult to climb",
      etymology_story: "From Latin 'arduus,' meaning steep, lofty, or difficult — originally describing literal steep terrain like cliffs and mountains. The metaphor is vivid: an arduous task is like climbing a vertical cliff, demanding prolonged, grinding physical or mental effort.",
      memory_hook: "ARDUOUS = ARD (hard) + U + OUS: 'Hard FOR YOU and then some.' Picture an explorer ARDUOUSly scaling a near-vertical rock face — sweat dripping, barely moving upward. That sustained, agonizing effort level is exactly what arduous means."
    },
    word_family: [
      { word: "arduously", type: "adverb", meaning: "in a demanding, laborious, and difficult manner" },
      { word: "arduousness", type: "noun", meaning: "the quality of requiring great effort and endurance" }
    ]
  },

  artless: {
    word_breakdown: {
      prefix: null,
      root: { part: "art", meaning: "skill, craft, learned ability", origin: "Latin ars/artis (skill, craft)", family: ["artist", "artifact", "artisan", "artful"] },
      suffix: { part: "-less", meaning: "without, lacking", origin: "Old English", family: ["fearless", "careless", "helpless", "harmless"] },
      literal_meaning: "without art or artifice; lacking guile or craft",
      etymology_story: "From 'art' (Latin 'ars,' meaning skill or craft) + '-less' (Old English, meaning without). Originally, 'art' included the skill of deception and rhetoric. An artless person lacks those artificial skills of manipulation — they're naturally, transparently honest, sometimes to a fault.",
      memory_hook: "ARTLESS = without ARTFUL trickery. The Artful Dodger (from Oliver Twist!) is a master of crafty deception — ART-FULL of tricks. An ART-LESS person has none of those tricks — they just say exactly what they think, guileless and open."
    },
    word_family: [
      { word: "artlessly", type: "adverb", meaning: "in a natural, sincere, guileless manner" },
      { word: "artlessness", type: "noun", meaning: "the quality of being transparent and without deception" },
      { word: "artful", type: "adjective", meaning: "cunning, crafty, or skillfully deceptive (antonym)" }
    ]
  },

  ascetic: {
    word_breakdown: {
      prefix: null,
      root: { part: "ascet", meaning: "to practice, to exercise", origin: "Greek askētikos (laborious), from askein (to work, exercise, train)", family: ["asceticism", "ascetically"] },
      suffix: { part: "-ic", meaning: "relating to, characterized by", origin: "Greek/Latin", family: ["athletic", "pathetic", "electric"] },
      literal_meaning: "one characterized by rigorous exercise and practice",
      etymology_story: "From Greek 'askētikos,' meaning hard-working or practiced through training — from 'askein' (to work, to practice). Greek athletes used 'askein' for rigorous physical training. Later, monks borrowed the concept, applying the same word to spiritual rigor and self-denial.",
      memory_hook: "ASCETIC sounds like ATHLETIC — and they share a spiritual kinship! An athlete exercises the body to its limit; an ascetic exercises the soul through denial of pleasure. Both sacrifice comfort for a higher purpose. Trade the protein shake for a fast."
    },
    word_family: [
      { word: "asceticism", type: "noun", meaning: "the practice of severe self-discipline for spiritual or philosophical reasons" },
      { word: "ascetically", type: "adverb", meaning: "in a manner marked by austere self-denial" },
      { word: "ascete", type: "noun", meaning: "a person who practices asceticism" }
    ]
  },

  assiduous: {
    word_breakdown: {
      prefix: { part: "as-", meaning: "to, toward (variant of ad-)", origin: "Latin", family: ["assist", "assign", "assert"] },
      root: { part: "sid", meaning: "to sit, to settle", origin: "Latin sedere (to sit)", family: ["session", "sedentary", "reside", "preside"] },
      suffix: { part: "-uous", meaning: "characterized by (quality)", origin: "Latin", family: ["continuous", "ambiguous", "virtuous"] },
      literal_meaning: "one who sits down to a task and stays at it persistently",
      etymology_story: "From Latin 'assiduus' — 'as-' (toward, to) + 'sedere' (to sit). An assiduous person is someone who literally 'sits to' their work — they settle down and don't get up until it's done. The same 'sed/sid' root gives us 'sedentary' (staying seated) and 'reside' (to sit in a place).",
      memory_hook: "ASSIDUOUS = ASS in a SEAT! Someone who plants themselves in their chair and refuses to leave until the work is done. Embarrassingly memorable, but unforgettable. Plant it. Stay. That's assiduous."
    },
    word_family: [
      { word: "assiduously", type: "adverb", meaning: "with constant, careful, and thorough diligence" },
      { word: "assiduousness", type: "noun", meaning: "the quality of being persistent and thorough in work" },
      { word: "assiduity", type: "noun", meaning: "constant and careful effort; diligence" }
    ]
  },

  assuage: {
    word_breakdown: {
      prefix: { part: "as-", meaning: "to, toward", origin: "Old French/Latin", family: ["assist", "assign", "assemble"] },
      root: { part: "suav", meaning: "sweet, pleasant, mild", origin: "Latin suavis (sweet, pleasant)", family: ["suave", "persuade"] },
      suffix: null,
      literal_meaning: "to move toward sweetness; to make mild and pleasant",
      etymology_story: "From Old French 'assoagier,' from Latin 'ad-' (toward) + 'suavis' (sweet, pleasant). The Latin root 'suavis' gives us 'suave' (smoothly charming) and is cognate with 'sweet.' To assuage is to sweeten and smooth the sharp edge of pain, grief, or anxiety.",
      memory_hook: "ASSUAGE = A SOOTHING SAGE. Rub some medicinal sage on that emotional wound and feel it ease. Or picture a SUAVE doctor (SUAV + AS) gently pressing a cool cloth to your forehead — assuaging your pain with calm, sweet reassurance."
    },
    word_family: [
      { word: "assuagement", type: "noun", meaning: "the act of making grief or pain less intense" },
      { word: "assuager", type: "noun", meaning: "one who provides comfort or relief" }
    ]
  },

  attenuate: {
    word_breakdown: {
      prefix: { part: "at-", meaning: "to, toward (variant of ad-)", origin: "Latin", family: ["attach", "attend", "attract"] },
      root: { part: "ten", meaning: "thin, slender", origin: "Latin tenuis (thin, slender, fine)", family: ["thin", "tenuous", "extenuate"] },
      suffix: { part: "-ate", meaning: "to cause or perform", origin: "Latin", family: ["create", "separate", "generate"] },
      literal_meaning: "to cause to become thin or slender; to weaken",
      etymology_story: "From Latin 'attenuare' — 'at-' (toward) + 'tenuis' (thin). The root 'ten' meaning thin also gives us 'tenuous' (thinly connected, weak) and 'extenuate' (to thin out the severity of an offense — hence 'extenuating circumstances').",
      memory_hook: "ATTENUATE = A-TEN-uate: make it thin as a thread. Imagine a sound engineer turning the volume knob from 10 to 1 — attenuating the signal, thinning it down to a whisper. The signal gets thin, weak, stretched out."
    },
    word_family: [
      { word: "attenuation", type: "noun", meaning: "a gradual reduction in the strength or density of something" },
      { word: "attenuated", type: "adjective", meaning: "reduced in force, effect, or value" },
      { word: "tenuous", type: "adjective", meaning: "very thin, weak, or slight (related root)" }
    ]
  },

  audacious: {
    word_breakdown: {
      prefix: null,
      root: { part: "audac", meaning: "daring, boldness", origin: "Latin audax/audacis (bold, daring), from audere (to dare)", family: ["audacity", "audaciously"] },
      suffix: { part: "-ious", meaning: "characterized by", origin: "Latin", family: ["ferocious", "tenacious", "vivacious"] },
      literal_meaning: "characterized by boldness and daring",
      etymology_story: "From Latin 'audax' (bold, daring) — from 'audere' (to dare). Roman writers used 'audax' admiringly for courageous soldiers and critically for recklessly arrogant senators — both senses survive in English 'audacious,' which can mean either inspiringly bold or shockingly presumptuous.",
      memory_hook: "AUDACIOUS = OH-DA-CIOUS. Imagine someone jumping on stage uninvited and belting out a song — and absolutely KILLING it. The crowd gasps: 'OOH! DA! Oh WOW!' Their audacity paid off. OOH-DACIOUS: so bold it earns a gasp."
    },
    word_family: [
      { word: "audacity", type: "noun", meaning: "the willingness to take surprisingly bold risks" },
      { word: "audaciously", type: "adverb", meaning: "in a bold and daring manner" }
    ]
  },

  austere: {
    word_breakdown: {
      prefix: null,
      root: { part: "auster", meaning: "dry, harsh, bitter to the taste", origin: "Greek austēros (harsh, dry, bitter), from auein (to dry)", family: ["austerity", "austerely"] },
      suffix: { part: "-e", meaning: "(adjective-forming suffix)", origin: "French/Latin", family: [] },
      literal_meaning: "harsh and dry — like astringent unripe fruit that puckers the mouth",
      etymology_story: "From Greek 'austēros,' meaning harsh, dry, and bitter on the palate — like an astringent fruit that dries the tongue. Plato used it admiringly for people whose character was 'dry' of frivolity, then 'austerus' entered Latin and eventually English meaning strictly simple and severe.",
      memory_hook: "AUSTERE sounds like the OUTBACK of AUSTRALIA — notoriously harsh, no frills, no comfort, just brutal beauty and blazing sun. Or picture a severe schoolteacher with a perfectly bare desk, one chair, and zero tolerance for nonsense. Zero decoration. Zero indulgence."
    },
    word_family: [
      { word: "austerity", type: "noun", meaning: "sternness or severity; economic policies of reduced spending" },
      { word: "austerely", type: "adverb", meaning: "in a severe, strictly simple manner" }
    ]
  },

  autonomous: {
    word_breakdown: {
      prefix: { part: "auto-", meaning: "self", origin: "Greek", family: ["autobiography", "automatic", "automobile", "autopilot"] },
      root: { part: "nom", meaning: "law, rule, custom", origin: "Greek nomos (law, custom, rule)", family: ["astronomy", "economy", "taxonomy", "autonomy"] },
      suffix: { part: "-ous", meaning: "characterized by", origin: "Latin", family: ["famous", "nervous", "generous"] },
      literal_meaning: "governed by one's own laws; self-ruling",
      etymology_story: "From Greek 'autonomos' — 'auto-' (self) + 'nomos' (law). In ancient Greece, an autonomous city-state governed itself by its own laws rather than being subject to a foreign power. The word entered English in the early 1800s, then spread to describe self-governing individuals and self-driving systems.",
      memory_hook: "AUTO + NOMOS = your OWN laws. AUTONOMOUS = AUTOPILOT running on YOUR internal rules. An autonomous car navigates by its own programming. An autonomous person lives by their own principles — not someone else's rulebook. Self-law. Self-directed."
    },
    word_family: [
      { word: "autonomy", type: "noun", meaning: "the right or condition of self-governance" },
      { word: "autonomously", type: "adverb", meaning: "in a self-governing, independent manner" }
    ]
  },

  aver: {
    word_breakdown: {
      prefix: { part: "a-", meaning: "to, toward (variant of ad-)", origin: "Latin/Old French", family: ["avert", "avow", "avoid"] },
      root: { part: "ver", meaning: "true", origin: "Latin verus (true)", family: ["verify", "verdict", "veracity", "verity"] },
      suffix: null,
      literal_meaning: "to speak toward truth; to declare as true",
      etymology_story: "From Old French 'averer,' from Medieval Latin 'averare' — 'ad-' (to) + 'verus' (true). The prolific root 'ver' (true) also gives us 'verdict' (true saying), 'verify' (to make true), 'verity' (truth itself), and 'veracity' (truthfulness). To aver is to plant a flag on truth.",
      memory_hook: "AVER = A + VER (true). To AVER something is to declare it A VERY true thing — staking your reputation on it. 'I AVER that pineapple belongs on pizza.' You're not guessing. You're declaring. That's the VERy truth, verified."
    },
    word_family: [
      { word: "averment", type: "noun", meaning: "a positive, formal assertion" },
      { word: "veracity", type: "noun", meaning: "truthfulness; habitual observance of truth (related root)" },
      { word: "verify", type: "verb", meaning: "to confirm the truth of something (related root)" }
    ]
  },

  banal: {
    word_breakdown: {
      prefix: null,
      root: { part: "ban", meaning: "compulsory service; feudal proclamation", origin: "Old French ban (proclamation, public obligation), from Frankish *ban", family: ["banality", "banalize", "abandon"] },
      suffix: { part: "-al", meaning: "relating to, pertaining to", origin: "French/Latin", family: ["legal", "central", "musical"] },
      literal_meaning: "relating to public, compulsory obligation shared by all",
      etymology_story: "From Old French 'banal,' meaning 'of compulsory feudal service.' Medieval peasants were required to use the lord's communal mill, oven, and winepress — called 'banal' facilities because they were shared by all. What is common to everyone loses all distinction; hence 'banal' came to mean ordinary and unoriginal.",
      memory_hook: "BANAL = what's on your BAN-LIST of interesting things. So boring it should be banned from polite conversation. Imagine something so predictable it's been through the BANA (banana) grinder — all flavor stripped away, nothing left but mush."
    },
    word_family: [
      { word: "banality", type: "noun", meaning: "the quality of being utterly predictable and unoriginal" },
      { word: "banally", type: "adverb", meaning: "in a trite, unoriginal manner" },
      { word: "banalities", type: "noun", meaning: "trite, commonplace remarks or ideas (plural)" }
    ]
  },

  belie: {
    word_breakdown: {
      prefix: { part: "be-", meaning: "about, around, thoroughly (intensifier)", origin: "Old English", family: ["behead", "beloved", "besmirch"] },
      root: { part: "lie", meaning: "to say something false; to deceive", origin: "Old English lyge (a lie), lēogan (to lie)", family: ["lie", "liar"] },
      suffix: null,
      literal_meaning: "to thoroughly lie about; to misrepresent completely",
      etymology_story: "From Old English 'beleogan' — 'be-' (about, completely) + 'leogan' (to lie). Originally it meant to tell lies about someone specifically. Over centuries it shifted to describe anything — an expression, an appearance, a statistic — that misrepresents what lies beneath.",
      memory_hook: "BELIE = BE + LIE. To belie something is for its surface to BE a LIE about what's underneath. Her calm face BELIES (is a lie about) the panic inside. The easy exterior BELIES (lies about) the years of hidden effort."
    },
    word_family: [
      { word: "belying", type: "verb (present participle)", meaning: "giving a false impression of" },
      { word: "belied", type: "verb (past tense)", meaning: "contradicted or gave a false impression of" }
    ]
  },

  beneficent: {
    word_breakdown: {
      prefix: { part: "bene-", meaning: "well, good", origin: "Latin", family: ["benefit", "benevolent", "beneficial", "benefactor"] },
      root: { part: "fic", meaning: "to make, to do", origin: "Latin facere (to make, to do)", family: ["magnificent", "efficient", "maleficent", "artificial"] },
      suffix: { part: "-ent", meaning: "performing or being in a state of", origin: "Latin", family: ["magnificent", "sufficient", "efficient"] },
      literal_meaning: "one who actively does good deeds",
      etymology_story: "From Latin 'beneficentem' — 'bene-' (well) + 'facere' (to do). The Latin phrase 'bene facere' literally meant to do good. The same construction gives us its perfect opposite: 'maleficent' (doing evil, from 'male-' meaning badly) — Maleficent from Sleeping Beauty.",
      memory_hook: "BENE + FICENT: BENE = good (like a BENEFACTOR), FICENT = doing/making (like EFFICIENT or MAGNIFICENT). A bene-FICENT person is a GOOD-DOER. Opposite: MALE-ficent (evil-doer). One curses with love; the other showers with gifts."
    },
    word_family: [
      { word: "beneficence", type: "noun", meaning: "the quality of being kind and generous" },
      { word: "beneficently", type: "adverb", meaning: "in a kind and generous manner" },
      { word: "benefactor", type: "noun", meaning: "a person who gives financial or other help (related root)" }
    ]
  },

  bolster: {
    word_breakdown: {
      prefix: null,
      root: { part: "bolstr", meaning: "a long pillow or cushion; a support", origin: "Old English bolster (a long cylindrical cushion or pad)", family: ["bolstered", "bolstering"] },
      suffix: null,
      literal_meaning: "to prop up with a cushion or support from beneath",
      etymology_story: "From Old English 'bolster,' a long cylindrical pillow used to prop things up in beds and under injured limbs. The word survived from Proto-Germanic *bulsraz, related to the root for 'bag' or 'bulge.' The figurative sense — to reinforce arguments, morale, or economies — evolved naturally.",
      memory_hook: "A BOLSTER is a BIG CYLINDRICAL PILLOW that holds things up. To BOLSTER something is to shove a supportive cushion under it where it's sagging. A weak argument gets BOLSTERED with evidence — propped up like a broken leg with a firm pillow."
    },
    word_family: [
      { word: "bolstered", type: "adjective/verb", meaning: "supported, strengthened, or reinforced" },
      { word: "bolstering", type: "verb (present participle)", meaning: "providing support or reinforcement" }
    ]
  },

  bombastic: {
    word_breakdown: {
      prefix: null,
      root: { part: "bombast", meaning: "cotton padding; inflated, empty language", origin: "Old French bombace (cotton padding), from Medieval Latin bombax (cotton)", family: ["bombast", "bombastically"] },
      suffix: { part: "-ic", meaning: "relating to, characterized by", origin: "Greek/Latin", family: ["dramatic", "elastic", "fantastic"] },
      literal_meaning: "stuffed with padding; inflated with empty material",
      etymology_story: "From 'bombast' — originally raw cotton used to stuff and pad garments in the 16th century to make them look impressively large. Writers borrowed the metaphor for language puffed up with empty filler to sound grand. A bombastic speech is like an over-padded jacket: big-looking, mostly air.",
      memory_hook: "BOMB + ASTIC. A bombastic person BOMBS you with BLASTS of grand-sounding words that explode into... nothing. Like a fireworks show with all flash and no grand finale. BOMB-ast-ic: all explosion, zero substance. Just cotton stuffing."
    },
    word_family: [
      { word: "bombast", type: "noun", meaning: "high-sounding language with little real meaning or content" },
      { word: "bombastically", type: "adverb", meaning: "in a pompous, inflated manner" }
    ]
  },

  boorish: {
    word_breakdown: {
      prefix: null,
      root: { part: "boor", meaning: "a peasant farmer; a rude, unrefined person", origin: "Dutch boer (farmer), Old English gebūr (farmer, dweller)", family: ["boor", "boorishness", "boorishly"] },
      suffix: { part: "-ish", meaning: "having the character of; somewhat like", origin: "Old English", family: ["childish", "foolish", "selfish"] },
      literal_meaning: "having the character of a rough, uneducated farmer",
      etymology_story: "From Dutch 'boer' meaning farmer — the same word that gives us the 'Boers' (Dutch South African farmers). In 16th-century England, 'boor' became slang for an ill-mannered, clownish person, reflecting class prejudice that equated being rural with being crude.",
      memory_hook: "A BOORISH person is like a WILD BOAR at a dinner party — crashing through with zero social awareness, snorting, grunting, knocking over glasses. Picture a muddy wild pig attending a formal gala. BOOR-ish = BOAR-ish."
    },
    word_family: [
      { word: "boor", type: "noun", meaning: "a rough, unmannerly person" },
      { word: "boorishly", type: "adverb", meaning: "in a crude, unmannerly manner" },
      { word: "boorishness", type: "noun", meaning: "the quality of being crude and insensitive to social norms" }
    ]
  },

  burgeon: {
    word_breakdown: {
      prefix: null,
      root: { part: "burgeon", meaning: "a bud, a shoot; to sprout", origin: "Old French borjon/burjon (a bud, a shoot), from Medieval Latin *burrionem", family: ["burgeoning"] },
      suffix: null,
      literal_meaning: "to put forth buds; to sprout explosively",
      etymology_story: "From Old French 'borjonner' (to bud, to sprout), from 'borjon' (a bud or young shoot). The word entered English in the 14th century describing plants bursting into new growth. The figurative sense — rapid growth of businesses, ideas, or populations — followed naturally from that image of irresistible spring energy.",
      memory_hook: "BURGEON = BUD + URGE ON. Spring URGES the tree ON to produce new BUDS — that's burgeoning. Or picture a tiny food cart that BURGEON-s into a restaurant empire: starting as a single bud, then exploding into full bloom. Unstoppable growth."
    },
    word_family: [
      { word: "burgeoning", type: "adjective/verb", meaning: "growing or developing rapidly and vigorously" }
    ]
  },

  burnish: {
    word_breakdown: {
      prefix: null,
      root: { part: "burnish", meaning: "to make brown and bright; to polish to a shine", origin: "Old French burnir/brunir (to make brown, to polish), from brun (brown)", family: ["burnished", "burnisher"] },
      suffix: null,
      literal_meaning: "to bring to a warm, brownish shine by rubbing",
      etymology_story: "From Old French 'brunir' (to make brown or bright) — the same root as 'brown.' Medieval craftsmen polished metal until it gleamed with a warm, brownish luster. The figurative sense — deliberately enhancing one's reputation — emerged naturally from the idea of careful, effortful polishing.",
      memory_hook: "BURNISH = BURN + ISH. Not burning it — giving it a warm glow as if kissed by flame's warmth. Think of polishing a bronze statue until the surface radiates a deep, warm sheen — that's burnishing. Polish your reputation like burnished metal: rub it with effort until it gleams."
    },
    word_family: [
      { word: "burnished", type: "adjective", meaning: "polished by rubbing until it shines brightly" },
      { word: "burnisher", type: "noun", meaning: "a tool or person used to polish surfaces" }
    ]
  },

  buttress: {
    word_breakdown: {
      prefix: null,
      root: { part: "buttress", meaning: "a projecting support pushed against a wall", origin: "Old French bouterez (to thrust against), from bouter (to thrust, push)", family: ["abutment", "butt"] },
      suffix: null,
      literal_meaning: "something that pushes or thrusts against a structure to support it",
      etymology_story: "From Old French 'bouter' (to push or thrust against) — the same root that gives us 'butt' (to push with the head) and 'abutment' (a supporting structure). A stone buttress literally pushes against a wall from outside, preventing it from collapsing under its own weight.",
      memory_hook: "A BUTTRESS BUTTS up against something to support it — like a friend giving a collapsing wall a firm shoulder to lean on. BUTT-RESS: it BUTTS against the argument (or building) to keep it standing. Good data BUTTRESSES a shaky claim."
    },
    word_family: [
      { word: "buttressed", type: "adjective/verb", meaning: "supported or reinforced" },
      { word: "flying buttress", type: "noun phrase", meaning: "an arched external masonry support used in Gothic cathedrals" }
    ]
  },

  capricious: {
    word_breakdown: {
      prefix: null,
      root: { part: "capric", meaning: "a sudden leap; a goat's whim", origin: "Italian capriccio (a sudden start or fright), from capro (goat)", family: ["caprice", "capriciously", "capriciousness"] },
      suffix: { part: "-ious", meaning: "characterized by", origin: "Latin", family: ["suspicious", "vivacious", "tenacious"] },
      literal_meaning: "characterized by sudden, goat-like leaps in a new direction",
      etymology_story: "From Italian 'capriccio,' from 'capro' (goat) — because goats make sudden, unpredictable jumps in any direction. 'Capriccio' also meant a shudder that makes your hair stand up. The word gave us 'caprice' (sudden change of mood) and the lively musical form 'capriccio.'",
      memory_hook: "CAPRICIOUS = a GOAT (capra) being VICIOUS with your plans. Imagine a goat chewing your schedule — Tuesday: sunshine, Wednesday: hailstorm, Thursday: goat eats your umbrella. Totally capricious. You can never predict where the goat will jump next."
    },
    word_family: [
      { word: "caprice", type: "noun", meaning: "a sudden, unaccountable change of mood or behavior" },
      { word: "capriciously", type: "adverb", meaning: "in an unpredictable, impulsive manner" },
      { word: "capriciousness", type: "noun", meaning: "the tendency toward sudden, unpredictable changes" }
    ]
  },

  castigation: {
    word_breakdown: {
      prefix: null,
      root: { part: "castig", meaning: "to correct, to purify, to chastise", origin: "Latin castigare (to correct, chastise), from castus (pure) + agere (to drive)", family: ["castigate", "chaste", "chastise"] },
      suffix: { part: "-ation", meaning: "the act or result of", origin: "Latin", family: ["condemnation", "examination", "communication"] },
      literal_meaning: "the act of driving someone toward purity through punishment",
      etymology_story: "From Latin 'castigatio' — 'castus' (pure, morally upright) + 'agere' (to drive). Romans believed correction and punishment drove the impure toward virtue. The same root 'castus' gives us 'chaste' (pure) and 'chastise' (to discipline toward purity).",
      memory_hook: "CASTIGATION: the whole CAST of a production getting an absolutely blistering note session from the director. Imagine Gordon Ramsay CASTIGATING a line cook over undercooked risotto — forceful, public, withering. CAST-ig-ATION: when the cast gets it."
    },
    word_family: [
      { word: "castigate", type: "verb", meaning: "to reprimand someone severely" },
      { word: "castigatory", type: "adjective", meaning: "intended to punish or censure severely" },
      { word: "castigator", type: "noun", meaning: "one who castigates" }
    ]
  },

  catalyst: {
    word_breakdown: {
      prefix: { part: "cata-", meaning: "down, against, thoroughly", origin: "Greek", family: ["catastrophe", "catalogue", "catapult"] },
      root: { part: "lys", meaning: "to loosen, to free, to dissolve", origin: "Greek lyein (to loosen, untie, dissolve)", family: ["analysis", "paralysis", "electrolysis"] },
      suffix: { part: "-t", meaning: "(noun-forming element)", origin: "Greek", family: [] },
      literal_meaning: "something that dissolves resistance and frees a reaction",
      etymology_story: "From Greek 'katalysis' (dissolution) — 'kata-' (down, thoroughly) + 'lyein' (to loosen). The term was coined in chemistry in 1836 by Jöns Jakob Berzelius for substances that accelerate reactions without being consumed themselves. The figurative use — any person or event that triggers change — followed quickly.",
      memory_hook: "A CATALYST CATA-PULTS a reaction into motion! It CATA-LOOSENS (lys = loosen) everything from the bottom up so the whole reaction takes off. The catalyst frees the energy that was locked in — like pulling the pin from a grenade of possibility."
    },
    word_family: [
      { word: "catalyze", type: "verb", meaning: "to act as a catalyst; to cause or speed up change" },
      { word: "catalytic", type: "adjective", meaning: "relating to or acting as a catalyst" },
      { word: "catalysis", type: "noun", meaning: "the process by which a catalyst accelerates a reaction" }
    ]
  },

  caustic: {
    word_breakdown: {
      prefix: null,
      root: { part: "caust", meaning: "to burn", origin: "Greek kaustos (burnt), from kaiein (to burn)", family: ["holocaust", "cauterize", "hypocaust"] },
      suffix: { part: "-ic", meaning: "relating to, characterized by", origin: "Greek/Latin", family: ["electric", "drastic", "plastic"] },
      literal_meaning: "characterized by burning; able to burn through",
      etymology_story: "From Greek 'kaustikos' (burning) — from 'kaiein' (to burn). The same root gives us 'cauterize' (to burn tissue to stop bleeding), 'holocaust' (from holos + kaustos: wholly burned), and 'hypocaust' (the ancient Roman under-floor heating system). A caustic remark burns as surely as acid.",
      memory_hook: "CAUSTIC = CAUSE + STICK. A caustic comment burns and then STICKS — like a verbal brand. Think of CAUSTIC SODA (lye): it literally dissolves whatever it touches. A caustic review dissolves a restaurant's reputation just as thoroughly. Burns through everything."
    },
    word_family: [
      { word: "caustically", type: "adverb", meaning: "in a sharply critical and biting manner" },
      { word: "causticity", type: "noun", meaning: "the quality of being caustic; corrosive sharpness" },
      { word: "cauterize", type: "verb", meaning: "to burn tissue medically to stop bleeding or prevent infection (related root)" }
    ]
  },

  chicanery: {
    word_breakdown: {
      prefix: null,
      root: { part: "chicaner", meaning: "to quibble, to use tricks and petty maneuvers", origin: "French chicaner (to quibble), possibly from Middle German Schikane (harassment)", family: ["chicane", "chicanerous"] },
      suffix: { part: "-y", meaning: "quality or instance of", origin: "French", family: ["foolery", "trickery", "knavery"] },
      literal_meaning: "the quality or practice of using clever tricks and legal quibbles",
      etymology_story: "From French 'chicaner' (to quibble, use tricks) — possibly from Middle German 'Schikane' (harassment), or from the croquet term 'chicane' (an obstacle requiring tricky maneuvering). It entered English in the 17th century to describe clever, underhanded legal trickery.",
      memory_hook: "CHICANERY sounds like CHICK-AN-ERY — imagine a fast-talking carnival barker in a chicken costume running a shell game. Pure, gleaming chicanery. Or: CHI-CAN-ERY: 'I CAN! I can trick my way through anything!' The art of the sneaky workaround."
    },
    word_family: [
      { word: "chicane", type: "noun/verb", meaning: "a trick or deception; to use clever trickery" },
      { word: "chicanerous", type: "adjective", meaning: "characterized by chicanery (informal)" }
    ]
  },

  coagulate: {
    word_breakdown: {
      prefix: { part: "co-", meaning: "together, jointly", origin: "Latin", family: ["cooperate", "coexist", "combine"] },
      root: { part: "agul", meaning: "to curdle, to drive together", origin: "Latin cogere (to curdle, collect), from co- + agere (to drive)", family: ["cogent", "coerce"] },
      suffix: { part: "-ate", meaning: "to cause or perform", origin: "Latin", family: ["create", "separate", "generate"] },
      literal_meaning: "to drive together into a clump; to curdle",
      etymology_story: "From Latin 'coagulare' (to curdle, to clot) — from 'co-' (together) + a form of 'agere' (to drive). Think of milk being driven together into curds by an acid. The same root gives us 'coagulant' (a clotting agent) and 'coagulum' (a clot).",
      memory_hook: "COAGULATE = CO (together) + AGU-LATE (drive together late). Picture blood cells getting an urgent group chat: 'EVERYONE MEET HERE NOW.' They rush together and clump. CO-AGUL-ATE: they all showed up (ate/met) together in a co-op emergency."
    },
    word_family: [
      { word: "coagulation", type: "noun", meaning: "the process of changing from a liquid to a semi-solid mass" },
      { word: "coagulant", type: "noun", meaning: "a substance that causes coagulation" },
      { word: "coagulated", type: "adjective", meaning: "changed from liquid to a thickened or clotted mass" }
    ]
  },

  coda: {
    word_breakdown: {
      prefix: null,
      root: { part: "coda", meaning: "tail", origin: "Italian coda (tail), from Latin cauda (tail)", family: ["caudal", "queue"] },
      suffix: null,
      literal_meaning: "a tail; the concluding tail-section of a musical or literary work",
      etymology_story: "Directly from Italian 'coda' (tail), from Latin 'cauda' (tail). The same root gives us 'caudal' (relating to a tail in anatomy) and, through French, 'queue' (a line of people — literally a tail). In music, the coda is the tail of a composition that rounds it off satisfyingly.",
      memory_hook: "CODA = the TAIL of a piece of music — like a COD-fish with its tail waggling at the end. The coda wraps everything up with a bow, the final flourish. Think: COD-A — the tail end finishes the fish. The orchestra's tail wag."
    },
    word_family: [
      { word: "caudal", type: "adjective", meaning: "relating to or resembling a tail (related root)" },
      { word: "queue", type: "noun", meaning: "a tail-like line of waiting people or things (related root)" }
    ]
  },

  cogent: {
    word_breakdown: {
      prefix: { part: "co-", meaning: "together, completely", origin: "Latin", family: ["coerce", "collect", "combine"] },
      root: { part: "gen/ag", meaning: "to drive, to act, to lead", origin: "Latin agere/cogere (to drive together, to compel)", family: ["agent", "agile", "coerce", "exigent"] },
      suffix: { part: "-ent", meaning: "performing; having the quality of", origin: "Latin", family: ["urgent", "patient", "efficient"] },
      literal_meaning: "driving all points together; compelling by force of reason",
      etymology_story: "From Latin 'cogere' (to drive together, to compel) — 'co-' (together) + 'agere' (to drive). A cogent argument drives all its points together so tightly that the conclusion is inescapable. Romans used 'cogens' for physical compulsion; English borrowed it for logical compulsion.",
      memory_hook: "COGENT = COmpletely GENtle but TOTALLY compelling. A cogent argument doesn't shout — it simply drives every point together until agreement is the only exit. CO (together) + GENT: gently drives everything into one irresistible conclusion you can't argue with."
    },
    word_family: [
      { word: "cogently", type: "adverb", meaning: "in a clear, logical, and convincing manner" },
      { word: "cogency", type: "noun", meaning: "the quality of being clear, logical, and powerfully convincing" }
    ]
  },

  commensurate: {
    word_breakdown: {
      prefix: { part: "com-", meaning: "together, with", origin: "Latin", family: ["combine", "compare", "compete"] },
      root: { part: "mensur", meaning: "measure", origin: "Latin mensura (measure), from metiri (to measure)", family: ["measure", "dimension", "immense"] },
      suffix: { part: "-ate", meaning: "characterized by; in a state of", origin: "Latin", family: ["appropriate", "moderate", "adequate"] },
      literal_meaning: "measured together; of equal or proportional measure",
      etymology_story: "From Medieval Latin 'commensuratus' — 'com-' (together) + 'mensura' (measure). Something commensurate is 'measured alongside' something else and found proportionally matching. 'Mensura' also gives us 'dimension' (a measurement), 'immense' (beyond measure), and 'measurement' itself.",
      memory_hook: "COMMENSURATE = COM-MEASURE-ATE. Measured together and found to match. Imagine two pans on a balance scale settling perfectly level — those weights are COMMENSURATE. Your pay should COMMENSURATE (measure equally) with your work. Equal measure, equal reward."
    },
    word_family: [
      { word: "commensurately", type: "adverb", meaning: "in proportion; to a corresponding degree" },
      { word: "incommensurate", type: "adjective", meaning: "not in proportion; not corresponding in size or degree" },
      { word: "commensurateness", type: "noun", meaning: "the state of being proportionally equal or corresponding" }
    ]
  },

  compendium: {
    word_breakdown: {
      prefix: { part: "com-", meaning: "together, with", origin: "Latin", family: ["compile", "combine", "compress"] },
      root: { part: "pend", meaning: "to weigh, to hang", origin: "Latin pendere (to weigh, to hang)", family: ["pendant", "appendix", "compensate", "spend"] },
      suffix: { part: "-ium", meaning: "a thing of the specified type (neuter noun ending)", origin: "Latin", family: ["auditorium", "gymnasium", "aquarium"] },
      literal_meaning: "a thing that weighs everything together; a balanced, condensed summary",
      etymology_story: "From Latin 'compendium' — 'com-' (together) + 'pendere' (to weigh). Romans used it for a 'shortcut' or 'savings' — something that weighs all the essentials together without waste, like balancing a scale perfectly. It evolved to mean a comprehensive but concise reference collection.",
      memory_hook: "COMPENDIUM = COM-PEND (things hanging together). Imagine a beautiful hanging mobile with all the key facts dangling off it, perfectly balanced — COM-PENDing (pending/hanging) everything in one place. All the essentials, suspended in one elegant reference."
    },
    word_family: [
      { word: "compendious", type: "adjective", meaning: "containing a lot of information presented concisely" },
      { word: "compendiously", type: "adverb", meaning: "in a brief but comprehensive manner" }
    ]
  },

  complaisant: {
    word_breakdown: {
      prefix: { part: "com-", meaning: "with, together (intensifier)", origin: "Latin", family: ["comply", "complement", "complete"] },
      root: { part: "plais", meaning: "to please", origin: "French plaire (to please), from Latin placere (to please)", family: ["please", "pleasant", "placate", "placid"] },
      suffix: { part: "-ant", meaning: "performing; tending to do", origin: "French/Latin", family: ["pleasant", "servant", "relevant"] },
      literal_meaning: "thoroughly tending to please; one who strives to accommodate",
      etymology_story: "From French 'complaisant' (obliging, accommodating) — from 'complaire' (to please thoroughly), from Latin 'complacere.' This word is NOT the same as 'complacent' (self-satisfied). Complaisant means focused on pleasing OTHERS; complacent means pleased with YOURSELF.",
      memory_hook: "COMPLAISANT vs COMPLACENT: the A in complaisAnt = Accommodating others. The E in complacEnt = Everything about me is fine. Complaisant: eager to PLEASE (plais = please). Complacent: pleased with yourself. Same letters, totally opposite directions."
    },
    word_family: [
      { word: "complaisance", type: "noun", meaning: "willingness to please; obliging agreeableness" },
      { word: "complaisantly", type: "adverb", meaning: "in an accommodating, eager-to-please manner" }
    ]
  },

};

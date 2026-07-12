import type { Etymology } from './etymology';

export const etymologyData4: Record<string, Etymology> = {
  "obviate": {
    word_breakdown: {
      prefix: { part: "ob-", meaning: "against, toward", origin: "Latin", family: ["obstruct", "object", "oblique"] },
      root: { part: "via", meaning: "way, road, path", origin: "Latin", family: ["via", "viaduct", "deviate"] },
      suffix: { part: "-ate", meaning: "to make, to cause", origin: "Latin", family: ["alleviate", "mitigate", "placate"] },
      literal_meaning: "to make a way against (a problem) — to block it before it arrives",
      etymology_story: "From Latin 'obviare' meaning to go in the way of, to meet, to prevent — literally clearing the road of obstacles before you travel it. The Romans used it for blocking or preventing things by getting in front of them.",
      memory_hook: "OBVIously you ATE the problem before it could grow — you got rid of it proactively.",
    },
    word_family: [
      { word: "obviate", type: "verb", meaning: "to prevent or make unnecessary by taking advance action" },
      { word: "obvious", type: "adj", meaning: "easily seen or understood (from same root via — right in your path)" },
      { word: "obviously", type: "adv", meaning: "in a way that is easily perceived" },
    ],
  },

  "officious": {
    word_breakdown: {
      prefix: null,
      root: { part: "offici-", meaning: "office, duty, service", origin: "Latin", family: ["official", "officer", "office"] },
      suffix: { part: "-ous", meaning: "full of, having the quality of", origin: "Latin", family: ["verbose", "pompous", "onerous"] },
      literal_meaning: "full of official duty (excessively so)",
      etymology_story: "From Latin 'officiosus' meaning dutiful or obliging — but over time it soured into someone who performs duties nobody asked them to perform, pushing authority where it isn't wanted.",
      memory_hook: "The OFFICIOUS official offers official opinions on your offside parking — uninvited and unstoppable.",
    },
    word_family: [
      { word: "officious", type: "adj", meaning: "annoyingly eager to assert authority or offer unsolicited help" },
      { word: "officiously", type: "adv", meaning: "in an intrusively overbearing manner" },
      { word: "officiousness", type: "noun", meaning: "the quality of being overbearingly meddlesome" },
    ],
  },

  "onerous": {
    word_breakdown: {
      prefix: null,
      root: { part: "onus", meaning: "burden, load", origin: "Latin", family: ["onus", "exonerate"] },
      suffix: { part: "-ous", meaning: "full of, having the quality of", origin: "Latin", family: ["verbose", "pompous", "officious"] },
      literal_meaning: "full of burden",
      etymology_story: "From Latin 'onerosus' meaning burdensome, from 'onus' (load). When you exonerate someone, you lift the onus off them — when something is onerous, the onus sits heavy on your shoulders.",
      memory_hook: "ONEROUS — sounds like 'on us' — the whole crushing weight is ON US to deal with.",
    },
    word_family: [
      { word: "onerous", type: "adj", meaning: "burdensome and oppressively demanding" },
      { word: "onerously", type: "adv", meaning: "in a burdensome, oppressive manner" },
      { word: "onus", type: "noun", meaning: "a burden or responsibility" },
    ],
  },

  "opaque": {
    word_breakdown: {
      prefix: null,
      root: { part: "opac-", meaning: "shaded, dark, not transparent", origin: "Latin", family: ["opacity", "opacify"] },
      suffix: { part: "-ue", meaning: "adjective-forming ending (from French)", origin: "French/Latin", family: ["oblique", "plaque"] },
      literal_meaning: "shaded, not letting light through",
      etymology_story: "From Latin 'opacus' meaning shaded or dark, through Old French 'opaque.' It originally described shade cast by trees, then extended to any material that blocks light — and eventually to ideas that block understanding.",
      memory_hook: "O-PAAK — imagine trying to see through a wall painted jet black. Zero light gets through, just like zero understanding.",
    },
    word_family: [
      { word: "opaque", type: "adj", meaning: "not transparent; difficult to understand" },
      { word: "opacity", type: "noun", meaning: "the quality of being not transparent or unclear" },
      { word: "opaquely", type: "adv", meaning: "in a way that is unclear or hard to understand" },
    ],
  },

  "opprobrium": {
    word_breakdown: {
      prefix: { part: "op-", meaning: "against (variant of ob-)", origin: "Latin", family: ["oppose", "oppress", "opulent"] },
      root: { part: "probr-", meaning: "disgrace, infamy, reproach", origin: "Latin", family: ["opprobrious"] },
      suffix: { part: "-ium", meaning: "noun-forming suffix indicating a state or condition", origin: "Latin", family: ["equilibrium", "consortium", "podium"] },
      literal_meaning: "a state of being reproached against — public disgrace",
      etymology_story: "From Latin 'opprobrium' from 'ob' (against) + 'probrum' (disgraceful act), literally the condition of having something shameful held against you publicly. Roman orators used it for social stigma attached to dishonorable conduct.",
      memory_hook: "OPPROBRium — the crowd PROB-ably ROBbed him of his honor. Public shame heaped on like rotten tomatoes.",
    },
    word_family: [
      { word: "opprobrium", type: "noun", meaning: "harsh public condemnation and disgrace" },
      { word: "opprobrious", type: "adj", meaning: "expressing scorn or criticism; deserving of public disgrace" },
      { word: "opprobriously", type: "adv", meaning: "in a manner expressing public condemnation" },
    ],
  },

  "ostentation": {
    word_breakdown: {
      prefix: { part: "os-", meaning: "before, in front of (variant of ob-)", origin: "Latin", family: ["ostensible", "ostentatious"] },
      root: { part: "tent-", meaning: "to stretch out, show, display", origin: "Latin", family: ["tendon", "extend", "ostensible"] },
      suffix: { part: "-ation", meaning: "the act or result of", origin: "Latin", family: ["demonstration", "declaration", "illustration"] },
      literal_meaning: "the act of stretching out (to be seen) — putting yourself on display",
      etymology_story: "From Latin 'ostentare' meaning to show off or display — a frequentative of 'ostendere' (to show). The Romans used 'ostentatio' specifically for the kind of showy display meant to impress rather than inform.",
      memory_hook: "OSTENTATION — think of a peacock OSTENtatiously spreading its feathers: enormous, flashy, all about being seen.",
    },
    word_family: [
      { word: "ostentation", type: "noun", meaning: "pretentious display of wealth or achievement" },
      { word: "ostentatious", type: "adj", meaning: "characterized by showy display intended to impress" },
      { word: "ostentatiously", type: "adv", meaning: "in a showy, conspicuously boastful manner" },
      { word: "ostentatiousness", type: "noun", meaning: "the quality of being showy and boastful" },
    ],
  },

  "pariah": {
    word_breakdown: {
      prefix: null,
      root: { part: "paraiah", meaning: "hereditary drummer; member of a low-caste group", origin: "Tamil", family: ["parai (drum)"] },
      suffix: null,
      literal_meaning: "one who beats the drum (at festivals) — from the lowest social caste in South India",
      etymology_story: "From Tamil 'paraiyar' (plural of 'paraiyan'), referring to a caste of hereditary drummers in South India who were considered socially low and untouchable — British colonizers adopted the word to mean any social outcast.",
      memory_hook: "A PARIAH beats a drum no one wants to hear at the party — everyone moves away. The lone drummer, shunned.",
    },
    word_family: [
      { word: "pariah", type: "noun", meaning: "a social outcast shunned by others" },
    ],
  },

  "partisan": {
    word_breakdown: {
      prefix: null,
      root: { part: "part-", meaning: "part, side, faction", origin: "Latin/French", family: ["part", "party", "partition"] },
      suffix: { part: "-isan", meaning: "one who follows or belongs to", origin: "Italian/French", family: ["artisan", "courtesan"] },
      literal_meaning: "one who belongs to a part (a faction or side)",
      etymology_story: "From Italian 'partigiano' (one who takes a party's side), from 'parte' (part, side). It originally described irregular military fighters loyal to a cause — today it describes blind political loyalty without critical thought.",
      memory_hook: "A PARTISAN only sees one PART of the picture — their team's part — and ignores everything else.",
    },
    word_family: [
      { word: "partisan", type: "noun", meaning: "a strong, uncritical supporter of a party or cause" },
      { word: "partisan", type: "adj", meaning: "prejudiced in favor of one side; biased" },
      { word: "partisanship", type: "noun", meaning: "blind allegiance to a party or faction" },
      { word: "nonpartisan", type: "adj", meaning: "not aligned with any political party; impartial" },
    ],
  },

  "paucity": {
    word_breakdown: {
      prefix: null,
      root: { part: "pauc-", meaning: "few, little", origin: "Latin", family: ["pauper", "poco", "few"] },
      suffix: { part: "-ity", meaning: "the state or quality of", origin: "Latin", family: ["scarcity", "clarity", "brevity"] },
      literal_meaning: "the state of being few",
      etymology_story: "From Latin 'paucitas' meaning fewness or smallness, from 'paucus' (few, little). It shares its root with 'pauper' (one with little money) — both point to an uncomfortable smallness of quantity.",
      memory_hook: "PAUCITY sounds like POVERTY of quantity — a paucity of parking, a paucity of pizza, a paucity of patience.",
    },
    word_family: [
      { word: "paucity", type: "noun", meaning: "a very small or insufficient amount" },
      { word: "pauper", type: "noun", meaning: "a very poor person (shares root — one with little)" },
    ],
  },

  "pedantic": {
    word_breakdown: {
      prefix: null,
      root: { part: "pedagog-", meaning: "teacher, one who leads children", origin: "Greek", family: ["pedagogy", "pedant"] },
      suffix: { part: "-ic", meaning: "relating to, having the character of", origin: "Greek/Latin", family: ["academic", "dramatic", "pragmatic"] },
      literal_meaning: "of or like a pedant (an overly fussy teacher)",
      etymology_story: "From Italian 'pedante' (schoolteacher, then one who shows off learning), from Greek 'paidagogos' (teacher). The word shifted from 'teacher' to 'know-it-all who lectures on minor details' — capturing the most irritating teacher stereotype.",
      memory_hook: "A PEDANTIC person is like a PENDANT hanging around your neck — heavy, pointless, always dangling in your face correcting you.",
    },
    word_family: [
      { word: "pedantic", type: "adj", meaning: "excessively concerned with minor details and rules" },
      { word: "pedantically", type: "adv", meaning: "in an overly detail-obsessed manner" },
      { word: "pedant", type: "noun", meaning: "a person who is excessively concerned with minor rules and details" },
      { word: "pedantry", type: "noun", meaning: "excessive concern with formalism, precision, or rules" },
    ],
  },

  "penury": {
    word_breakdown: {
      prefix: null,
      root: { part: "pen-", meaning: "want, lack, scarcity", origin: "Latin", family: ["penal", "penurius"] },
      suffix: { part: "-ury", meaning: "condition, state (variant of -ary/-ory)", origin: "Latin", family: ["usury", "luxury"] },
      literal_meaning: "a state of want and lack",
      etymology_story: "From Latin 'penuria' meaning want, scarcity, or need — related to 'paene' (almost, scarcely) and possibly to 'paucus' (few). It describes not just poverty but the gnawing scarcity that strips away even necessities.",
      memory_hook: "PENURY — you don't even have a PENny. Extreme poverty where the penny jar is empty and the cupboard is bare.",
    },
    word_family: [
      { word: "penury", type: "noun", meaning: "extreme poverty and destitution" },
      { word: "penurious", type: "adj", meaning: "extremely poor; also excessively stingy" },
      { word: "penuriously", type: "adv", meaning: "in an extremely impoverished or miserly manner" },
    ],
  },

  "perfidy": {
    word_breakdown: {
      prefix: { part: "per-", meaning: "through, thoroughly; also away from (denoting deviation)", origin: "Latin", family: ["pervert", "perjure", "perfidious"] },
      root: { part: "fid-", meaning: "faith, trust, loyalty", origin: "Latin", family: ["fidelity", "confide", "bona fide"] },
      suffix: { part: "-y", meaning: "noun-forming suffix indicating quality or state", origin: "Latin/French", family: ["treachery", "infamy", "felony"] },
      literal_meaning: "going away from faith — betrayal of trust",
      etymology_story: "From Latin 'perfidia' (faithlessness, treachery), from 'perfidus' (faithless), from 'per' (away from) + 'fides' (faith). To commit perfidy is to step away from the faith you swore — a deliberate breaking of sacred trust.",
      memory_hook: "PERFIDY = PERfect FIDElity... reversed. You looked loyal on the outside while stabbing trust in the back.",
    },
    word_family: [
      { word: "perfidy", type: "noun", meaning: "deliberate betrayal of trust" },
      { word: "perfidious", type: "adj", meaning: "guilty of betrayal; treacherous" },
      { word: "perfidiously", type: "adv", meaning: "in a treacherous, faithless manner" },
    ],
  },

  "perfunctory": {
    word_breakdown: {
      prefix: { part: "per-", meaning: "through, completely", origin: "Latin", family: ["perform", "pervade", "perfect"] },
      root: { part: "funct-", meaning: "to perform, execute, carry out", origin: "Latin", family: ["function", "defunct", "malfunction"] },
      suffix: { part: "-ory", meaning: "relating to, characterized by", origin: "Latin", family: ["mandatory", "preparatory", "cursory"] },
      literal_meaning: "relating to getting something fully done (but only to get through it)",
      etymology_story: "From Latin 'perfunctorius' (superficial, negligent), from 'perfungi' (to get through with, discharge). It implies completing something just to cross it off the list — getting through the motions without real engagement.",
      memory_hook: "PERFUNCtory — you did it, but you had zero FUN and it barely FUNCtioned as effort. Just going through the motions.",
    },
    word_family: [
      { word: "perfunctory", type: "adj", meaning: "done as a mere formality with little care or effort" },
      { word: "perfunctorily", type: "adv", meaning: "in a cursory, routine manner without genuine effort" },
      { word: "perfunctoriness", type: "noun", meaning: "the quality of doing something without real engagement" },
    ],
  },

  "perspicacious": {
    word_breakdown: {
      prefix: { part: "per-", meaning: "through, thoroughly", origin: "Latin", family: ["perceive", "permeate", "perspire"] },
      root: { part: "spic-", meaning: "to look, see, observe", origin: "Latin", family: ["spectator", "inspect", "conspicuous"] },
      suffix: { part: "-acious", meaning: "inclined to, having a lot of", origin: "Latin", family: ["tenacious", "vivacious", "pertinacious"] },
      literal_meaning: "inclined to see through things — sharp-eyed and perceptive",
      etymology_story: "From Latin 'perspicax' meaning sharp-sighted, from 'perspicere' (to see through), built from 'per' (through) + 'specere' (to look). A perspicacious person sees through the surface to the truth beneath.",
      memory_hook: "PERSPICacious — a detective with PERFECT SPECtacles that let them see through walls, lies, and disguises.",
    },
    word_family: [
      { word: "perspicacious", type: "adj", meaning: "having keen, sharp insight and perception" },
      { word: "perspicaciously", type: "adv", meaning: "with sharp insight and discernment" },
      { word: "perspicacity", type: "noun", meaning: "the quality of having sharp insight" },
    ],
  },

  "pertinacious": {
    word_breakdown: {
      prefix: { part: "per-", meaning: "thoroughly, completely", origin: "Latin", family: ["pervade", "persist", "perpetual"] },
      root: { part: "tin-", meaning: "to hold, grasp", origin: "Latin", family: ["tenacious", "retain", "contain"] },
      suffix: { part: "-acious", meaning: "inclined to, having a strong tendency toward", origin: "Latin", family: ["perspicacious", "vivacious", "tenacious"] },
      literal_meaning: "thoroughly inclined to hold on — gripping tightly and refusing to let go",
      etymology_story: "From Latin 'pertinax' (holding fast, stubborn), from 'per' (thoroughly) + 'tenax' (holding, gripping). Like a dog that's gotten its teeth into something and absolutely will not release — stubborn persistence to the extreme.",
      memory_hook: "PERTINACIOUS — this person PERTINENTLY, TENACIOUSly holds their ground. They're stuck like Velcro and twice as annoying.",
    },
    word_family: [
      { word: "pertinacious", type: "adj", meaning: "stubbornly persistent in purpose despite opposition" },
      { word: "pertinaciously", type: "adv", meaning: "in an obstinately persistent manner" },
      { word: "pertinaciousness", type: "noun", meaning: "the quality of being stubbornly determined" },
      { word: "pertinacity", type: "noun", meaning: "stubborn persistence; dogged determination" },
    ],
  },

  "phlegmatic": {
    word_breakdown: {
      prefix: null,
      root: { part: "phlegm-", meaning: "phlegm (one of the four bodily humors); sluggish, cold humor", origin: "Greek", family: ["phlegm", "phlegmon"] },
      suffix: { part: "-atic", meaning: "relating to, having the character of", origin: "Greek/Latin", family: ["dramatic", "pragmatic", "systematic"] },
      literal_meaning: "of the nature of phlegm — cold, slow-moving, unemotional",
      etymology_story: "From Greek 'phlegmatikos' (abounding in phlegm), based on ancient humoral medicine where phlegm (cold, wet humor) governed calm, slow, unemotional temperaments. A person dominated by phlegm was thought to be unruffled by anything.",
      memory_hook: "PHLEGMATIC — imagine someone so calm they're basically made of cold PHLEGM. Nothing excites them, nothing ruffles them. Not even that.",
    },
    word_family: [
      { word: "phlegmatic", type: "adj", meaning: "having a calm, unemotional temperament that is rarely excited" },
      { word: "phlegmatically", type: "adv", meaning: "in a calm, unemotional, unhurried manner" },
      { word: "phlegm", type: "noun", meaning: "mucus; also calmness of temperament" },
    ],
  },

  "placate": {
    word_breakdown: {
      prefix: null,
      root: { part: "plac-", meaning: "to please, to calm, to appease", origin: "Latin", family: ["placid", "complacent", "implacable"] },
      suffix: { part: "-ate", meaning: "to cause, to make (verb-forming)", origin: "Latin", family: ["alleviate", "mitigate", "obviate"] },
      literal_meaning: "to make calm or pleased",
      etymology_story: "From Latin 'placare' meaning to appease or soothe, related to 'placere' (to please). The Romans used it for appeasing gods or angry enemies — today we use it for calming anyone from angry bosses to toddlers.",
      memory_hook: "PLACATE — place a PLATE of cookies in front of the angry person. Suddenly placid. Problem solved (temporarily).",
    },
    word_family: [
      { word: "placate", type: "verb", meaning: "to calm someone's anger by making concessions" },
      { word: "placid", type: "adj", meaning: "calmly peaceful or untroubled (shares root)" },
      { word: "implacable", type: "adj", meaning: "impossible to placate; relentlessly hostile" },
      { word: "placatory", type: "adj", meaning: "intended to make someone less angry; conciliatory" },
    ],
  },

  "platitude": {
    word_breakdown: {
      prefix: null,
      root: { part: "plat-", meaning: "flat, broad", origin: "French/Greek", family: ["plateau", "platform", "plate"] },
      suffix: { part: "-itude", meaning: "quality, state, condition", origin: "Latin", family: ["aptitude", "attitude", "magnitude"] },
      literal_meaning: "the quality of being flat — flatness of thought",
      etymology_story: "From French 'platitude' (flatness, dullness), from 'plat' (flat), coined in the 18th century by analogy with 'latitude' and 'altitude' to describe statements that are completely flat — without elevation, depth, or originality.",
      memory_hook: "A PLATITUDE is a FLAT-itude — as flat and uninspiring as a pancake, served cold with no syrup.",
    },
    word_family: [
      { word: "platitude", type: "noun", meaning: "a trite, overused remark offered as if meaningful" },
      { word: "platitudinous", type: "adj", meaning: "full of platitudes; dully commonplace" },
      { word: "platitudinously", type: "adv", meaning: "in a trite, clichéd manner" },
    ],
  },

  "plausible": {
    word_breakdown: {
      prefix: null,
      root: { part: "plaud-/plaus-", meaning: "to applaud, to approve", origin: "Latin", family: ["applaud", "applause", "plaudit"] },
      suffix: { part: "-ible", meaning: "capable of, worthy of", origin: "Latin", family: ["credible", "feasible", "audible"] },
      literal_meaning: "worthy of applause — deserving of approval (i.e., convincing enough to be accepted)",
      etymology_story: "From Latin 'plausibilis' (deserving applause, pleasing), from 'plaudere' (to applaud). Something plausible is convincing enough that the audience might clap in agreement — it passes the 'worthy of approval' test, even if it hasn't been proven.",
      memory_hook: "PLAUSIBLE — could get a PLAUSE (applause) from the crowd. Not necessarily true, but convincing enough to get a clap.",
    },
    word_family: [
      { word: "plausible", type: "adj", meaning: "seeming reasonable or believable" },
      { word: "plausibly", type: "adv", meaning: "in a way that seems reasonable or credible" },
      { word: "plausibility", type: "noun", meaning: "the quality of seeming believable or reasonable" },
      { word: "implausible", type: "adj", meaning: "not seeming reasonable or probable" },
    ],
  },

  "polarize": {
    word_breakdown: {
      prefix: null,
      root: { part: "polar-", meaning: "of the pole; relating to opposite ends", origin: "Latin/Greek", family: ["pole", "polar", "polarity"] },
      suffix: { part: "-ize", meaning: "to make, to cause to become", origin: "Greek", family: ["dramatize", "maximize", "mobilize"] },
      literal_meaning: "to push toward opposite poles",
      etymology_story: "From 'polar' (of the poles), from Latin 'polus' and Greek 'polos' (pivot, axis). Polarizing a debate pushes everyone toward one of two opposite ends — like the North and South Poles, as far apart as you can get.",
      memory_hook: "POLARIZE — imagine a magnet snapping people to opposite POLES. No middle ground, just two extremes facing off.",
    },
    word_family: [
      { word: "polarize", type: "verb", meaning: "to divide into two opposing and extreme positions" },
      { word: "polarizing", type: "adj", meaning: "causing people to take sharply opposing positions" },
      { word: "polarization", type: "noun", meaning: "the division of people into opposing groups" },
      { word: "polarity", type: "noun", meaning: "the state of having two opposite or contradictory tendencies" },
    ],
  },

  "pomposity": {
    word_breakdown: {
      prefix: null,
      root: { part: "pomp-", meaning: "a solemn procession, pageant, splendor", origin: "Latin/Greek", family: ["pomp", "pompous", "pompadour"] },
      suffix: { part: "-osity", meaning: "the quality or state of", origin: "Latin", family: ["verbosity", "generosity", "grandiosity"] },
      literal_meaning: "the quality of putting on a great solemn display — inflated self-importance",
      etymology_story: "From Latin 'pompa' (solemn procession), from Greek 'pompe' (a sending, escort, procession). Pomposity takes the grandeur of a royal procession and applies it to someone's ridiculous self-regard — they believe they deserve a fanfare just for entering the room.",
      memory_hook: "POMPOSITY — they waltz in like a king at a POMPO-us parade, trumpets blaring, for absolutely no reason.",
    },
    word_family: [
      { word: "pomposity", type: "noun", meaning: "an exaggerated sense of self-importance" },
      { word: "pompous", type: "adj", meaning: "affectedly grand, self-important, and arrogant" },
      { word: "pompously", type: "adv", meaning: "in a self-importantly arrogant manner" },
    ],
  },

  "pragmatic": {
    word_breakdown: {
      prefix: null,
      root: { part: "pragma-", meaning: "deed, act, practical affair", origin: "Greek", family: ["pragmatism", "pragmatist"] },
      suffix: { part: "-ic", meaning: "relating to, of the nature of", origin: "Greek", family: ["academic", "dynamic", "systematic"] },
      literal_meaning: "relating to practical deeds and affairs",
      etymology_story: "From Greek 'pragmatikos' (relating to business or practical matters), from 'pragma' (deed, act), from 'prassein' (to do). Greek philosophers contrasted pragmatic thinking — focused on real-world results — with purely theoretical idealism.",
      memory_hook: "PRAGMATIC — PRAGMA sounds like PROGRAM. A pragmatist runs the program that actually works, not the ideal one that sounds great in theory.",
    },
    word_family: [
      { word: "pragmatic", type: "adj", meaning: "focused on practical solutions rather than abstract ideals" },
      { word: "pragmatically", type: "adv", meaning: "in a practical, realistic manner" },
      { word: "pragmatism", type: "noun", meaning: "a practical approach to problems based on what works" },
      { word: "pragmatist", type: "noun", meaning: "a person who is guided by practical considerations" },
    ],
  },

  "preclude": {
    word_breakdown: {
      prefix: { part: "pre-", meaning: "before, in advance", origin: "Latin", family: ["prevent", "predict", "preempt"] },
      root: { part: "clud-/clus-", meaning: "to close, shut", origin: "Latin", family: ["exclude", "include", "conclude"] },
      suffix: null,
      literal_meaning: "to shut before — to close off in advance",
      etymology_story: "From Latin 'praecludere' (to close before, to shut off), from 'prae' (before) + 'claudere' (to close). If a gate is shut before you arrive, access is precluded — the closure happens in advance, preventing entry or possibility.",
      memory_hook: "PRECLUDE = PRE + CLOSE. The door was already CLOSED before you even got there. No entry, no option, no chance.",
    },
    word_family: [
      { word: "preclude", type: "verb", meaning: "to prevent something from happening by prior action" },
      { word: "preclusion", type: "noun", meaning: "the action of preventing something in advance" },
      { word: "preclusive", type: "adj", meaning: "tending to prevent or exclude in advance" },
    ],
  },

  "presumptuous": {
    word_breakdown: {
      prefix: { part: "pre-", meaning: "before, ahead", origin: "Latin", family: ["predict", "precede", "preempt"] },
      root: { part: "sumpt-", meaning: "to take, seize", origin: "Latin", family: ["assume", "resume", "consume"] },
      suffix: { part: "-uous", meaning: "having the nature of, full of", origin: "Latin", family: ["virtuous", "continuous", "tempestuous"] },
      literal_meaning: "full of taking ahead — seizing something before you have the right to",
      etymology_story: "From Latin 'praesumptuosus' (full of bold assumptions), from 'praesumere' (to take beforehand, to anticipate). To be presumptuous is to claim, assume, or act on something before you've been granted the right to — taking liberties not yet given.",
      memory_hook: "PRESUMPTUOUS — they PRESUME too much and SUMP it all for themselves. Showing up and taking the host's chair before being invited to sit.",
    },
    word_family: [
      { word: "presumptuous", type: "adj", meaning: "overstepping appropriate boundaries with unwarranted boldness" },
      { word: "presumptuously", type: "adv", meaning: "in an overconfident, boundary-crossing manner" },
      { word: "presumptuousness", type: "noun", meaning: "the quality of overstepping one's authority or place" },
      { word: "presumption", type: "noun", meaning: "behavior that is audaciously bold; an assumption taken without proof" },
    ],
  },

  "prevaricate": {
    word_breakdown: {
      prefix: { part: "pre-", meaning: "before, in front", origin: "Latin", family: ["prevent", "predispose", "prelude"] },
      root: { part: "varic-", meaning: "straddling, with legs spread; walking crookedly", origin: "Latin", family: ["varicose", "prevaricator"] },
      suffix: { part: "-ate", meaning: "to do, to cause (verb-forming)", origin: "Latin", family: ["fabricate", "obfuscate", "equivocate"] },
      literal_meaning: "to walk with legs straddled — to straddle or dodge the straight path of truth",
      etymology_story: "From Latin 'praevaricari' (to walk crookedly, straddle), from 'varus' (bent, knock-kneed). Roman law used it for advocates who secretly colluded with the opposing side, walking a crooked line instead of a straight one — hence evading, dodging, not going straight to the truth.",
      memory_hook: "PREVARICATE — to walk CROOKED before you reach the truth. Like a drunk trying to walk a straight line — zigzagging, never quite getting there.",
    },
    word_family: [
      { word: "prevaricate", type: "verb", meaning: "to speak evasively to avoid the direct truth" },
      { word: "prevarication", type: "noun", meaning: "the act of speaking evasively or misleadingly" },
      { word: "prevaricator", type: "noun", meaning: "a person who evades the truth" },
    ],
  },

  "pristine": {
    word_breakdown: {
      prefix: null,
      root: { part: "pristin-", meaning: "former, original, earlier state", origin: "Latin", family: ["prior", "primitive", "pristine"] },
      suffix: { part: "-e", meaning: "adjective ending", origin: "Latin", family: ["sublime", "divine", "marine"] },
      literal_meaning: "in its original, former state — untouched as it first was",
      etymology_story: "From Latin 'pristinus' meaning former or original, related to 'prior' (earlier). The word evolved from its literal sense of 'original state' to mean immaculately clean — because the original, untouched state of something is by definition unspoiled.",
      memory_hook: "PRISTINE — PRIS-tine, like a PRISON that's never been opened. Perfectly sealed, untouched, exactly as the day it was made.",
    },
    word_family: [
      { word: "pristine", type: "adj", meaning: "in perfect, unspoiled, immaculately clean condition" },
      { word: "pristinely", type: "adv", meaning: "in a perfectly clean, unspoiled manner" },
    ],
  },

  "probity": {
    word_breakdown: {
      prefix: null,
      root: { part: "prob-", meaning: "good, honest; worthy of approval", origin: "Latin", family: ["probe", "approve", "probable"] },
      suffix: { part: "-ity", meaning: "the quality or state of", origin: "Latin", family: ["integrity", "clarity", "brevity"] },
      literal_meaning: "the quality of being good and honest — moral uprightness",
      etymology_story: "From Latin 'probitas' (honesty, uprightness), from 'probus' (good, honest, upright). The same root gives us 'prove' and 'probe' — testing something thoroughly to find it good. Probity is the quality of having been tested and found consistently honest.",
      memory_hook: "PROBITY — this person has been PROBEd and PROVED to be good through and through. Zero corruption, even under pressure.",
    },
    word_family: [
      { word: "probity", type: "noun", meaning: "the quality of being completely honest and morally upright" },
      { word: "probe", type: "verb", meaning: "to investigate thoroughly (shares root — testing for truth)" },
    ],
  },

  "problematic": {
    word_breakdown: {
      prefix: { part: "pro-", meaning: "before, forward", origin: "Greek", family: ["problem", "project", "propose"] },
      root: { part: "blem-/ballo-", meaning: "to throw", origin: "Greek", family: ["emblem", "problem", "symbol"] },
      suffix: { part: "-atic", meaning: "having the character of, relating to", origin: "Greek", family: ["dramatic", "systematic", "pragmatic"] },
      literal_meaning: "having the character of a thing thrown forward — an obstacle set in your path",
      etymology_story: "From Greek 'problematikos', from 'problema' (a thing thrown forward, an obstacle), from 'pro' (before) + 'ballein' (to throw). A problem was literally something thrown in your way — problematic things keep throwing obstacles at you.",
      memory_hook: "PROBLEMATIC — something keeps THROWING problems at you, one after another, right in your path.",
    },
    word_family: [
      { word: "problematic", type: "adj", meaning: "presenting a difficulty or causing concern" },
      { word: "problematically", type: "adv", meaning: "in a manner that causes problems or difficulties" },
      { word: "problem", type: "noun", meaning: "a thing thrown in your way; a difficulty" },
    ],
  },

  "proclivity": {
    word_breakdown: {
      prefix: { part: "pro-", meaning: "forward, in front, inclined toward", origin: "Latin", family: ["proceed", "promote", "propel"] },
      root: { part: "cliv-", meaning: "slope, hill, inclination", origin: "Latin", family: ["declivity", "acclivity", "proclive"] },
      suffix: { part: "-ity", meaning: "the quality or state of", origin: "Latin", family: ["propensity", "activity", "captivity"] },
      literal_meaning: "a forward slope — a natural tilt or inclination toward something",
      etymology_story: "From Latin 'proclivitas' (inclination, propensity), from 'proclivis' (sloping forward, prone to), from 'pro' (forward) + 'clivus' (slope). Imagine a hill sloping forward — if you're standing on it, you naturally roll that way. A proclivity is a mental slope you keep rolling down.",
      memory_hook: "PROCLIVITY — your brain is on a SLOPE and keeps sliding toward the same thing. A natural, inevitable lean.",
    },
    word_family: [
      { word: "proclivity", type: "noun", meaning: "a natural, habitual tendency toward a particular behavior" },
      { word: "proclive", type: "adj", meaning: "naturally inclined or prone to something (archaic)" },
    ],
  },

  "profound": {
    word_breakdown: {
      prefix: { part: "pro-", meaning: "before, in front; very", origin: "Latin", family: ["project", "propel", "profound"] },
      root: { part: "fund-", meaning: "bottom, depth, foundation", origin: "Latin", family: ["fundamental", "foundation", "profundity"] },
      suffix: null,
      literal_meaning: "from the very bottom — deep at its foundation",
      etymology_story: "From Latin 'profundus' (deep, vast), from 'pro' (before, forward, very) + 'fundus' (bottom). Something profound reaches all the way to the bottom — the deepest level of understanding or significance, not just the surface.",
      memory_hook: "PROFOUND — PRO + FUND. It goes all the way to the BOTTOM of the FUND (fundus). Not shallow end — the deep end, no floor in sight.",
    },
    word_family: [
      { word: "profound", type: "adj", meaning: "having great depth of insight or far-reaching significance" },
      { word: "profoundly", type: "adv", meaning: "in a way that has deep significance" },
      { word: "profundity", type: "noun", meaning: "great depth of thought, knowledge, or meaning" },
    ],
  },

  "proliferate": {
    word_breakdown: {
      prefix: { part: "proli-", meaning: "offspring, progeny", origin: "Latin", family: ["prolific", "proletariat"] },
      root: { part: "fer-", meaning: "to bear, carry, produce", origin: "Latin", family: ["fertile", "transfer", "refer"] },
      suffix: { part: "-ate", meaning: "to do, to cause (verb-forming)", origin: "Latin", family: ["generate", "create", "propagate"] },
      literal_meaning: "to bear offspring — to produce rapidly and abundantly",
      etymology_story: "From Latin 'proles' (offspring) + 'ferre' (to bear) — literally to bear offspring in abundance. First used in biology for rapid cell division, then expanded to any rapid multiplication of things — from bacteria to coffee shops.",
      memory_hook: "PROLIFERATE — PROLI babies FERATE (ferry) themselves everywhere at top speed. One coffee shop becomes thirty in six months.",
    },
    word_family: [
      { word: "proliferate", type: "verb", meaning: "to increase rapidly in number, often excessively" },
      { word: "proliferation", type: "noun", meaning: "rapid increase in number or spread" },
      { word: "proliferative", type: "adj", meaning: "tending to grow or multiply rapidly" },
      { word: "prolific", type: "adj", meaning: "producing many works or offspring; highly fruitful (shares root)" },
    ],
  },

  "propitious": {
    word_breakdown: {
      prefix: { part: "pro-", meaning: "before, on behalf of, favorable to", origin: "Latin", family: ["promote", "propel", "proponent"] },
      root: { part: "piti-/petere", meaning: "to seek, strive toward; also to appease", origin: "Latin", family: ["compete", "petition", "appetite"] },
      suffix: { part: "-ous", meaning: "full of, having the quality of", origin: "Latin", family: ["auspicious", "gracious", "pernicious"] },
      literal_meaning: "inclined to be favorable — leaning toward a good outcome",
      etymology_story: "From Latin 'propitius' (favorable, gracious), possibly from 'pro' (before, for) + 'petere' (to seek). Originally used of gods who were favorably inclined toward you — a propitious deity was one seeking to help, not hinder.",
      memory_hook: "PROPITIOUS — PRO (for you) + PITI (pity, mercy). The universe is PRO-you today and showing some mercy. Lucky signs all around.",
    },
    word_family: [
      { word: "propitious", type: "adj", meaning: "presenting favorable conditions likely to lead to success" },
      { word: "propitiously", type: "adv", meaning: "in a favorably auspicious manner" },
      { word: "propitiousness", type: "noun", meaning: "the quality of being favorable or auspicious" },
      { word: "propitiate", type: "verb", meaning: "to win or regain the favor of a god or person through pleasing acts" },
    ],
  },

  "prosaic": {
    word_breakdown: {
      prefix: null,
      root: { part: "prosa-", meaning: "prose (direct speech, ordinary language)", origin: "Latin", family: ["prose", "proser"] },
      suffix: { part: "-ic", meaning: "relating to, having the character of", origin: "Latin/Greek", family: ["poetic", "heroic", "lyric"] },
      literal_meaning: "having the character of prose — ordinary, without poetic lift",
      etymology_story: "From Latin 'prosaicus' (in prose), from 'prosa' (prose), from 'prorsus' (straight forward, direct). Prose is direct and functional; poetry soars. Prosaic things are stuck in the straight-line world of ordinary prose, never lifting off.",
      memory_hook: "PROSAIC — just PROSE, no poetry. The Grand Canyon is 'a big hole.' Life described like a tax form.",
    },
    word_family: [
      { word: "prosaic", type: "adj", meaning: "commonplace and dull, lacking imaginative quality" },
      { word: "prosaically", type: "adv", meaning: "in a dull, uninspired, everyday manner" },
      { word: "prosaicness", type: "noun", meaning: "the quality of being dull and ordinary" },
      { word: "prose", type: "noun", meaning: "ordinary written or spoken language without poetic structure" },
    ],
  },

  "protagonist": {
    word_breakdown: {
      prefix: { part: "proto-", meaning: "first, chief, original", origin: "Greek", family: ["prototype", "protocol", "proton"] },
      root: { part: "agon-", meaning: "contest, struggle, game", origin: "Greek", family: ["antagonist", "agony", "antagonize"] },
      suffix: { part: "-ist", meaning: "one who does or is", origin: "Greek", family: ["antagonist", "strategist", "finalist"] },
      literal_meaning: "the first one in the contest — the chief competitor in the struggle",
      etymology_story: "From Greek 'protagonistes' (the first actor in a play), from 'protos' (first) + 'agonistes' (actor, combatant in a contest). Greek theater had the protagonist as the primary actor who drove the drama — the one whose choices and struggles the play centered on.",
      memory_hook: "PROTAGONIST — PROTO (first) + AGON (struggle). The FIRST one in the FIGHT. The story belongs to them.",
    },
    word_family: [
      { word: "protagonist", type: "noun", meaning: "the main character or central figure in a story" },
      { word: "antagonist", type: "noun", meaning: "the opponent or adversary of the protagonist" },
      { word: "protagonistic", type: "adj", meaning: "relating to or characteristic of a protagonist" },
    ],
  },

  "prudent": {
    word_breakdown: {
      prefix: null,
      root: { part: "prudens/providens", meaning: "foreseeing, aware, knowing ahead", origin: "Latin", family: ["provide", "provident", "prudence"] },
      suffix: { part: "-ent", meaning: "having a quality; being in a state of", origin: "Latin", family: ["confident", "diligent", "resilient"] },
      literal_meaning: "one who sees or knows ahead — foreseeing and wise",
      etymology_story: "From Latin 'prudens' (foreseeing, wise), contracted from 'providens' (looking ahead), from 'pro' (before) + 'videre' (to see). A prudent person sees around corners — they anticipate consequences before acting impulsively.",
      memory_hook: "PRUDENT — a PRUDE who thinks AHEAD. Cautious, careful, no impulse purchases. Brings an umbrella when it's 10% chance of rain.",
    },
    word_family: [
      { word: "prudent", type: "adj", meaning: "showing careful judgment and wise foresight" },
      { word: "prudently", type: "adv", meaning: "in a careful, judicious manner" },
      { word: "prudence", type: "noun", meaning: "the quality of being careful and showing good judgment" },
      { word: "imprudent", type: "adj", meaning: "not showing care for consequences; rash" },
    ],
  },

  "querulous": {
    word_breakdown: {
      prefix: null,
      root: { part: "querul-", meaning: "to complain, to lament", origin: "Latin", family: ["quarrel", "query", "querulous"] },
      suffix: { part: "-ous", meaning: "full of, having the quality of", origin: "Latin", family: ["grievous", "raucous", "tedious"] },
      literal_meaning: "full of complaint — given to constant lamenting",
      etymology_story: "From Latin 'querulus' (complaining, plaintive), from 'queri' (to complain, lament). The same root gives us 'quarrel' — querulous people haven't quite reached a quarrel, but they're constantly on the verge, with a running commentary of grievances.",
      memory_hook: "QUERULOUS — like someone who QUERIES everything with a WHINE. 'But WHY is the sky blue? And WHY is the food cold? And WHY—'",
    },
    word_family: [
      { word: "querulous", type: "adj", meaning: "habitually complaining in an irritable, whining manner" },
      { word: "querulously", type: "adv", meaning: "in a complaining, whining manner" },
      { word: "querulousness", type: "noun", meaning: "the habit of complaining constantly" },
    ],
  },

  "recalcitrant": {
    word_breakdown: {
      prefix: { part: "re-", meaning: "back, again", origin: "Latin", family: ["resist", "rebel", "refuse"] },
      root: { part: "calcitrant-/calcitr-", meaning: "to kick (like a horse kicking back)", origin: "Latin", family: ["recalcitrate"] },
      suffix: { part: "-ant", meaning: "performing the action of", origin: "Latin", family: ["resistant", "defiant", "hesitant"] },
      literal_meaning: "one who kicks back — one who bucks and resists authority",
      etymology_story: "From Latin 'recalcitrare' (to kick back), from 're' (back) + 'calcitrare' (to kick), from 'calx' (heel). The image is a horse that keeps kicking backwards when you try to move it forward — stubbornly resisting any direction you push.",
      memory_hook: "RECALCITRANT — a mule KICKING BACK with its CALCITE (heel). Every time you push forward, it kicks back. Every. Single. Time.",
    },
    word_family: [
      { word: "recalcitrant", type: "adj", meaning: "stubbornly refusing to comply with authority" },
      { word: "recalcitrantly", type: "adv", meaning: "in a stubbornly defiant manner" },
      { word: "recalcitrance", type: "noun", meaning: "the quality of being obstinately resistant" },
    ],
  },

  "reclusive": {
    word_breakdown: {
      prefix: { part: "re-", meaning: "back, away", origin: "Latin", family: ["retreat", "recoil", "retire"] },
      root: { part: "clus-/clud-", meaning: "to close, shut", origin: "Latin", family: ["exclude", "include", "preclude"] },
      suffix: { part: "-ive", meaning: "tending to, having the nature of", origin: "Latin", family: ["exclusive", "conclusive", "intrusive"] },
      literal_meaning: "tending to shut oneself away — closed off from others",
      etymology_story: "From medieval Latin 'reclusivus', from 'recludere' (to shut back, enclose), from 're' (back) + 'claudere' (to close). A recluse literally shuts themselves back from the world — like a door closing itself in, locking others out.",
      memory_hook: "RECLUSIVE — RE-CLOSE-ive. They keep RE-CLOSING the door on the world. Every time you knock: click, the lock turns again.",
    },
    word_family: [
      { word: "reclusive", type: "adj", meaning: "deliberately avoiding social contact and preferring solitude" },
      { word: "reclusively", type: "adv", meaning: "in a solitary, withdrawn manner" },
      { word: "recluse", type: "noun", meaning: "a person who lives in seclusion" },
      { word: "reclusiveness", type: "noun", meaning: "the quality of preferring isolation" },
    ],
  },

  "refute": {
    word_breakdown: {
      prefix: { part: "re-", meaning: "back, against", origin: "Latin", family: ["rebut", "reject", "repel"] },
      root: { part: "fut-", meaning: "to strike, beat back, suppress", origin: "Latin", family: ["confute", "refute"] },
      suffix: null,
      literal_meaning: "to beat back (an argument) — to drive a claim back with force",
      etymology_story: "From Latin 'refutare' (to drive back, rebut, suppress), from 're' (back) + 'futare' (to beat). To refute an argument is to beat it back conclusively with evidence — not merely to disagree but to demolish it and send it packing.",
      memory_hook: "REFUTE — you REPUTE them wrong with PROOF. Their argument came at you; you hit it right back with facts.",
    },
    word_family: [
      { word: "refute", type: "verb", meaning: "to prove a statement or claim is wrong with evidence" },
      { word: "refutation", type: "noun", meaning: "the action of proving a claim to be wrong" },
      { word: "irrefutable", type: "adj", meaning: "impossible to deny or disprove" },
    ],
  },

  "relegate": {
    word_breakdown: {
      prefix: { part: "re-", meaning: "back, away", origin: "Latin", family: ["remove", "reduce", "relegate"] },
      root: { part: "leg-", meaning: "to send with a commission; law, delegation", origin: "Latin", family: ["delegate", "legacy", "legate"] },
      suffix: { part: "-ate", meaning: "to cause, to do (verb-forming)", origin: "Latin", family: ["delegate", "investigate", "allocate"] },
      literal_meaning: "to send back away — to dispatch to a lesser position",
      etymology_story: "From Latin 'relegare' (to send away, banish, remove), from 're' (back, away) + 'legare' (to send with a commission). Roman officials used it for sending someone into exile — relegation demotes or banishes from a position of importance.",
      memory_hook: "RELEGATE — RE-LEGate. Your legs get sent to the back of the bus. Demoted from the spotlight to the footnote.",
    },
    word_family: [
      { word: "relegate", type: "verb", meaning: "to assign to a lower rank or less important position" },
      { word: "relegation", type: "noun", meaning: "the action of being demoted to a lower rank" },
    ],
  },

  "repudiate": {
    word_breakdown: {
      prefix: { part: "re-", meaning: "back, away", origin: "Latin", family: ["reject", "refuse", "revoke"] },
      root: { part: "pudi-/pudor", meaning: "shame, sense of shame; also related to foot/kicking away", origin: "Latin", family: ["impudent", "pudendum"] },
      suffix: { part: "-ate", meaning: "to cause, to do (verb-forming)", origin: "Latin", family: ["negate", "abrogate", "abdicate"] },
      literal_meaning: "to push away with shame — to kick away and disown",
      etymology_story: "From Latin 'repudiare' (to divorce, reject, refuse), from 'repudium' (rejection, divorce), possibly from 're' (back) + 'pud-' (foot, kick). Romans used it for formally divorcing a spouse — a public, legal act of rejection and disowning.",
      memory_hook: "REPUDIATE — to RE-PUDIATE (push away with your foot). Kick it away with force and say: nothing to do with me.",
    },
    word_family: [
      { word: "repudiate", type: "verb", meaning: "to reject or deny something as false or without authority" },
      { word: "repudiation", type: "noun", meaning: "the act of refusing to accept or be associated with something" },
    ],
  },

  "rescind": {
    word_breakdown: {
      prefix: { part: "re-", meaning: "back, away", origin: "Latin", family: ["retract", "revoke", "reverse"] },
      root: { part: "scind-", meaning: "to cut, split", origin: "Latin", family: ["scissors", "schism", "abscind"] },
      suffix: null,
      literal_meaning: "to cut back — to sever and remove what was granted",
      etymology_story: "From Latin 'rescindere' (to cut away, annul), from 're' (back) + 'scindere' (to cut, tear). To rescind is to cut away what was previously in place — like snipping a promise with scissors. Gone, severed, no longer binding.",
      memory_hook: "RESCIND — RE-SCISSORS. They took scissors and cut up the offer letter. Rescinded. Snip snip.",
    },
    word_family: [
      { word: "rescind", type: "verb", meaning: "to officially cancel or withdraw a decision or offer" },
      { word: "rescission", type: "noun", meaning: "the official cancellation or revocation of a law or agreement" },
    ],
  },

  "reticent": {
    word_breakdown: {
      prefix: { part: "re-", meaning: "again, back; here: emphasis on continuing", origin: "Latin", family: ["remain", "retort", "restrain"] },
      root: { part: "tic-/tac-", meaning: "to be silent", origin: "Latin", family: ["taciturn", "tacit", "reticence"] },
      suffix: { part: "-ent", meaning: "being, having the quality of", origin: "Latin", family: ["reticent", "absent", "content"] },
      literal_meaning: "continuing to be silent — keeping quiet",
      etymology_story: "From Latin 'reticere' (to keep silent, say nothing), from 're' (intensive) + 'tacere' (to be silent). Both reticent and taciturn share the 'tac-/tic-' root of silence — reticent implies choosing not to speak, while taciturn is a permanent trait.",
      memory_hook: "RETICENT — RE-TICK-ENT. Like a clock that TICKS but never chimes. Lots going on inside, zero coming out.",
    },
    word_family: [
      { word: "reticent", type: "adj", meaning: "inclined to say little; reserved in expression" },
      { word: "reticently", type: "adv", meaning: "in a reserved, uncommunicative manner" },
      { word: "reticence", type: "noun", meaning: "the quality of being uncommunicative or restrained in speech" },
    ],
  },

  "rhetoric": {
    word_breakdown: {
      prefix: null,
      root: { part: "rhetor-", meaning: "a public speaker, orator", origin: "Greek", family: ["rhetor", "rhetorical", "rhetorician"] },
      suffix: { part: "-ic", meaning: "relating to, of the art of", origin: "Greek", family: ["poetic", "logic", "music"] },
      literal_meaning: "relating to the art of public speaking",
      etymology_story: "From Greek 'rhetorike' (the art of the orator), from 'rhetor' (orator, teacher of oratory), related to 'rhema' (word, speech) and 'rhein' (to speak). Ancient Greeks considered rhetoric one of the great arts — only later did it acquire its negative connotation of empty impressive-sounding speech.",
      memory_hook: "RHETORIC — a RHETORIC orator talking in ROAR-ETIC circles. All thunder, no lightning. Impressive sound, questionable content.",
    },
    word_family: [
      { word: "rhetoric", type: "noun", meaning: "persuasive language, often elaborate but lacking substance" },
      { word: "rhetorical", type: "adj", meaning: "relating to rhetoric; (of a question) asked for effect, not an answer" },
      { word: "rhetorically", type: "adv", meaning: "in terms of rhetoric; for effect rather than information" },
      { word: "rhetorician", type: "noun", meaning: "an expert in rhetoric; a person skilled in persuasive speech" },
    ],
  },

  "rigorous": {
    word_breakdown: {
      prefix: null,
      root: { part: "rigor-", meaning: "stiffness, hardness, strictness", origin: "Latin", family: ["rigor", "rigor mortis", "rigidity"] },
      suffix: { part: "-ous", meaning: "full of, having the quality of", origin: "Latin", family: ["vigorous", "strenuous", "laborious"] },
      literal_meaning: "full of stiffness and hardness — strict, unyielding",
      etymology_story: "From Latin 'rigorosus' (strict, severe), from 'rigor' (stiffness, hardness, severity). The same root gives us 'rigor mortis' — the stiffening of a corpse. A rigorous standard is unyielding and hard — it doesn't flex, doesn't make exceptions.",
      memory_hook: "RIGOROUS — RIGOR-ous, like RIGOR MORTIS for sloppiness. It's dead. No softness, no exceptions. Hard as a frozen board.",
    },
    word_family: [
      { word: "rigorous", type: "adj", meaning: "extremely thorough and demanding, allowing no error" },
      { word: "rigorously", type: "adv", meaning: "in an extremely thorough and exacting manner" },
      { word: "rigor", type: "noun", meaning: "the quality of being extremely thorough or demanding" },
      { word: "rigidity", type: "noun", meaning: "the quality of being stiff and inflexible" },
    ],
  },

  "ruse": {
    word_breakdown: {
      prefix: null,
      root: { part: "rus-", meaning: "to retreat, dodge, turn aside (of a hunted animal doubling back)", origin: "Old French", family: ["ruse", "reuse (Old French: to turn back)"] },
      suffix: null,
      literal_meaning: "a doubling-back — a dodge or detour used to throw off pursuit",
      etymology_story: "From Old French 'reuser' (to retreat, drive back, dodge) or 'ruse' (a dodge, circuit). Originally used in hunting for the trick a hare uses — doubling back on its own tracks to confuse the hounds. By extension, any deceptive maneuver to mislead a pursuer.",
      memory_hook: "A RUSE — the hare's secret weapon: double back on your own tracks and let the hound sniff in circles. Misdirection at its finest.",
    },
    word_family: [
      { word: "ruse", type: "noun", meaning: "a trick or deceptive maneuver to mislead someone" },
    ],
  },

  "sanction": {
    word_breakdown: {
      prefix: null,
      root: { part: "sanct-", meaning: "holy, sacred, inviolable; to make sacred", origin: "Latin", family: ["sacred", "saint", "sanctify"] },
      suffix: { part: "-ion", meaning: "the act or result of", origin: "Latin", family: ["action", "permission", "condition"] },
      literal_meaning: "the act of making something sacred/official — formal approval or official punishment",
      etymology_story: "From Latin 'sanctio' (a law, decree, solemn enactment), from 'sancire' (to make sacred, enact). Originally it meant the penalty attached to a law to make it binding and inviolable — hence both meanings: the approval (making official) and the penalty (enforcement).",
      memory_hook: "SANCTION is the saint who approves AND punishes. 'I sanctify this action' OR 'I sanction thee for breaking the rule.' One word, opposite powers.",
    },
    word_family: [
      { word: "sanction", type: "noun", meaning: "official approval; or a punitive penalty" },
      { word: "sanction", type: "verb", meaning: "to officially approve; or to impose a penalty on" },
      { word: "sanctioned", type: "adj", meaning: "officially approved or authorized" },
      { word: "sanctionable", type: "adj", meaning: "liable to official penalty" },
    ],
  },

  "satiate": {
    word_breakdown: {
      prefix: null,
      root: { part: "sati-", meaning: "enough, sufficient, full", origin: "Latin", family: ["satiate", "saturate", "satisfy"] },
      suffix: { part: "-ate", meaning: "to cause, to make (verb-forming)", origin: "Latin", family: ["placate", "mitigate", "alleviate"] },
      literal_meaning: "to make full — to fill to the point of enough and beyond",
      etymology_story: "From Latin 'satiare' (to satisfy fully), from 'satis' (enough, sufficient). The same root gives us 'satisfy' and 'saturation' — all pointing to reaching the point of enough, and often crossing into too much.",
      memory_hook: "SATIATE — you ate until SATI (satisfied) — and then you kept eating. Now you can't move. Sated beyond reason.",
    },
    word_family: [
      { word: "satiate", type: "verb", meaning: "to fully satisfy a desire or appetite, often to excess" },
      { word: "satiation", type: "noun", meaning: "the state of being fully satisfied to the point of excess" },
      { word: "satiable", type: "adj", meaning: "capable of being satisfied" },
      { word: "insatiable", type: "adj", meaning: "impossible to satisfy; always wanting more" },
    ],
  },

  "skeptic": {
    word_breakdown: {
      prefix: null,
      root: { part: "skeptic-/skept-", meaning: "to look around, consider, examine", origin: "Greek", family: ["skepticism", "skeptical"] },
      suffix: { part: "-ic", meaning: "one who belongs to or follows; relating to", origin: "Greek", family: ["stoic", "cynic", "critic"] },
      literal_meaning: "one who looks carefully and considers before accepting",
      etymology_story: "From Greek 'skeptikos' (thoughtful, inquiring), from 'skeptesthai' (to look around, examine). The ancient Greek Skeptics were philosophers who argued that knowledge claims should always be examined before acceptance — skepticism as philosophical method, not mere doubt.",
      memory_hook: "SKEPTIC — they SPEC things out (SPECtacles on, eyes squinting). Show me the data. I'll SCOPE it before I believe it.",
    },
    word_family: [
      { word: "skeptic", type: "noun", meaning: "someone who questions accepted beliefs and demands evidence" },
      { word: "skeptical", type: "adj", meaning: "not easily convinced; questioning claims without sufficient proof" },
      { word: "skeptically", type: "adv", meaning: "in a doubtful, questioning manner" },
      { word: "skepticism", type: "noun", meaning: "a questioning attitude that demands evidence before belief" },
    ],
  },

  "soporific": {
    word_breakdown: {
      prefix: null,
      root: { part: "sopor-", meaning: "deep sleep", origin: "Latin", family: ["soporific", "sopor"] },
      suffix: { part: "-fic", meaning: "making, causing", origin: "Latin", family: ["pacific", "prolific", "horrific"] },
      literal_meaning: "sleep-making — causing deep sleep",
      etymology_story: "From Latin 'soporificus' (sleep-inducing), from 'sopor' (deep sleep, heavy slumber) + 'facere' (to make). Romans used 'sopor' for the deepest, hardest-to-wake-from sleep — soporific things don't just make you drowsy, they knock you out.",
      memory_hook: "SOPORIFIC — SOPOR (snore) + FIC (makes). It MAKES you SNORE. The professor's monotone is literally a sleep machine.",
    },
    word_family: [
      { word: "soporific", type: "adj", meaning: "tending to cause drowsiness or sleep through dullness" },
      { word: "soporific", type: "noun", meaning: "a drug or other substance that induces sleep" },
      { word: "soporiferously", type: "adv", meaning: "in a drowsiness-inducing manner" },
    ],
  },

  "specious": {
    word_breakdown: {
      prefix: null,
      root: { part: "speci-", meaning: "appearance, look, show, beauty", origin: "Latin", family: ["species", "specimen", "special"] },
      suffix: { part: "-ous", meaning: "full of, having the quality of", origin: "Latin", family: ["gorgeous", "gracious", "suspicious"] },
      literal_meaning: "full of appearance — beautiful-looking but deceptively so",
      etymology_story: "From Latin 'speciosus' (good-looking, plausible, showy), from 'species' (appearance, form). Originally meant genuinely beautiful — then shifted to mean only seeming beautiful or valid, masking internal flaws. The pretty package that contains nothing worthwhile.",
      memory_hook: "SPECIOUS — SPEC-ial looking, but a SPECK of truth inside. All gleam, no gold. Chocolate wrapper, empty box.",
    },
    word_family: [
      { word: "specious", type: "adj", meaning: "appearing convincing on the surface but actually misleading" },
      { word: "speciously", type: "adv", meaning: "in a seemingly valid but actually false manner" },
      { word: "speciousness", type: "noun", meaning: "the quality of appearing reasonable while being misleading" },
    ],
  },

  "stolid": {
    word_breakdown: {
      prefix: null,
      root: { part: "stolid-", meaning: "dull, slow-witted, impassive", origin: "Latin", family: ["stolidus", "stolidity"] },
      suffix: { part: "-id", meaning: "having the quality of (adjective-forming)", origin: "Latin", family: ["morbid", "vivid", "tepid"] },
      literal_meaning: "having a dull, impassive quality — unresponsive to emotion",
      etymology_story: "From Latin 'stolidus' (dull, slow, impassive), possibly related to 'stultus' (foolish) or 'stare' (to stand still). A stolid person stands still emotionally — unmoved, unruffled, their face a blank wall regardless of what's happening around them.",
      memory_hook: "STOLID — a SOLID stone STATUE. Earthquakes happen, scandals erupt, and they just... stand there. Same expression. Always.",
    },
    word_family: [
      { word: "stolid", type: "adj", meaning: "calm and unresponsive; difficult to excite or disturb" },
      { word: "stolidly", type: "adv", meaning: "in a calm, impassive, unemotional manner" },
      { word: "stolidity", type: "noun", meaning: "the quality of being unemotionally calm and unresponsive" },
    ],
  },

  "subjugate": {
    word_breakdown: {
      prefix: { part: "sub-", meaning: "under, beneath", origin: "Latin", family: ["subdue", "subordinate", "submit"] },
      root: { part: "jug-", meaning: "yoke (the wooden frame placed on animals to control them)", origin: "Latin", family: ["conjugal", "jugular", "yoga"] },
      suffix: { part: "-ate", meaning: "to cause, to do (verb-forming)", origin: "Latin", family: ["dominate", "subjugate", "captivate"] },
      literal_meaning: "to put under the yoke — to force beneath the burden of control",
      etymology_story: "From Latin 'subjugare' (to put under the yoke), from 'sub' (under) + 'jugum' (yoke). Roman conquerors literally forced defeated enemies under a yoke — a humiliating ceremony symbolizing total submission and loss of freedom.",
      memory_hook: "SUBJUGATE — put them UNDER the JUGULAR's yoke. The yoke goes around the neck. Control from above, surrender from below.",
    },
    word_family: [
      { word: "subjugate", type: "verb", meaning: "to bring under domination or control, especially by conquest" },
      { word: "subjugation", type: "noun", meaning: "the act of bringing under control or domination" },
      { word: "subjugator", type: "noun", meaning: "one who subjugates or conquers others" },
    ],
  },

  "subtle": {
    word_breakdown: {
      prefix: { part: "sub-", meaning: "under, beneath", origin: "Latin", family: ["subtext", "subconscious", "subliminal"] },
      root: { part: "tel-/til-", meaning: "to weave; woven cloth, web", origin: "Latin", family: ["textile", "texture", "subtle"] },
      suffix: null,
      literal_meaning: "finely woven — so finely made it's hard to see the individual threads",
      etymology_story: "From Latin 'subtilis' (finely woven, fine, exact), from 'sub' (under) + 'tela' (web, woven cloth). The finest linen was so delicately woven it was almost transparent — subtle things are like that fine weave: hard to see unless you look very carefully.",
      memory_hook: "SUBTLE — SUB (under) + TILE (texture). Hidden underneath the surface texture, barely visible. Blink and you miss it.",
    },
    word_family: [
      { word: "subtle", type: "adj", meaning: "so delicate or understated as to be difficult to detect" },
      { word: "subtly", type: "adv", meaning: "in a way that is not immediately obvious" },
      { word: "subtlety", type: "noun", meaning: "the quality of being delicate, nuanced, or not obvious" },
    ],
  },

  "superficial": {
    word_breakdown: {
      prefix: { part: "super-", meaning: "above, on the surface, over", origin: "Latin", family: ["surface", "superimpose", "supersede"] },
      root: { part: "faci-/fic-", meaning: "face, surface, form", origin: "Latin", family: ["face", "facade", "surface"] },
      suffix: { part: "-ial", meaning: "relating to, having the quality of", origin: "Latin", family: ["official", "facial", "spatial"] },
      literal_meaning: "relating to the upper surface — existing only at the face level",
      etymology_story: "From Latin 'superficialis' (of the surface only), from 'superficies' (surface, top layer), from 'super' (above) + 'facies' (face, surface). Something superficial never goes below the surface — it's all facade, no depth.",
      memory_hook: "SUPERFICIAL — it's all SUPER FACE. Just a face with no body behind it. Looks good from the top; hollow underneath.",
    },
    word_family: [
      { word: "superficial", type: "adj", meaning: "concerned only with surface appearances, lacking depth" },
      { word: "superficially", type: "adv", meaning: "in a way that concerns only the surface; not deeply" },
      { word: "superficiality", type: "noun", meaning: "lack of depth; concern only with appearances" },
    ],
  },

  "superfluous": {
    word_breakdown: {
      prefix: { part: "super-", meaning: "above, over, beyond", origin: "Latin", family: ["surplus", "superabundance", "superlative"] },
      root: { part: "flu-", meaning: "to flow", origin: "Latin", family: ["fluid", "flux", "affluent"] },
      suffix: { part: "-ous", meaning: "full of, having the quality of", origin: "Latin", family: ["copious", "glorious", "strenuous"] },
      literal_meaning: "overflowing — more than what flows adequately, the excess spilling over",
      etymology_story: "From Latin 'superfluus' (running over, excessive), from 'super' (over, above) + 'fluere' (to flow). Like a glass filled until it overflows — the liquid spilling over the top is superfluous, serving no purpose except to make a mess.",
      memory_hook: "SUPERFLUOUS — SUPER (over) + FLOW. The cup overFLOWs. The overflow is superfluous: unwanted, unnecessary, just dripping off the table.",
    },
    word_family: [
      { word: "superfluous", type: "adj", meaning: "more than what is needed; redundant and serving no purpose" },
      { word: "superfluously", type: "adv", meaning: "in a way that is excessive and unnecessary" },
      { word: "superfluousness", type: "noun", meaning: "the quality of being in excess of what is needed" },
      { word: "superfluity", type: "noun", meaning: "an unnecessarily large amount; excess" },
    ],
  },
};

export interface WordPart {
  part: string;
  meaning: string;
  origin: string;
  family: string[];
}

export interface WordBreakdown {
  prefix: WordPart | null;
  root: WordPart;
  suffix: WordPart | null;
  literal_meaning: string;
  etymology_story: string;
  memory_hook: string;
}

export interface WordFamilyEntry {
  word: string;
  type: "noun" | "verb" | "adj" | "adv";
  meaning: string;
}

export interface Etymology {
  word_breakdown: WordBreakdown;
  word_family: WordFamilyEntry[];
}

export const etymologyData3: Record<string, Etymology> = {
  "Implacable": {
    word_breakdown: {
      prefix: { part: "im-", meaning: "not", origin: "Latin", family: ["impossible", "imperfect", "immovable"] },
      root: { part: "plac", meaning: "to please, to calm", origin: "Latin placāre", family: ["placate", "placid", "complacent"] },
      suffix: { part: "-able", meaning: "capable of being", origin: "Latin -abilis", family: ["movable", "bearable", "manageable"] },
      literal_meaning: "not capable of being calmed",
      etymology_story: "From Latin implacabilis, combining im- (not) with placare (to appease or soothe). If someone is implacable, no amount of pleasing or appeasing can calm them down.",
      memory_hook: "IM-PLAC-able: you can't PLACE a peace offering in their hands — they'll throw it right back at you.",
    },
    word_family: [
      { word: "implacable", type: "adj", meaning: "impossible to pacify or satisfy" },
      { word: "implacably", type: "adv", meaning: "in a relentlessly uncompromising way" },
      { word: "placate", type: "verb", meaning: "to make someone less angry or hostile" },
      { word: "placid", type: "adj", meaning: "calm and peaceful" },
    ],
  },

  "Implicit": {
    word_breakdown: {
      prefix: { part: "im-", meaning: "in, into", origin: "Latin", family: ["implant", "import", "impose"] },
      root: { part: "plic", meaning: "to fold, to entangle", origin: "Latin plicāre", family: ["explicit", "complicate", "replicate"] },
      suffix: { part: "-it", meaning: "past participle marker", origin: "Latin -itus", family: ["explicit", "tacit"] },
      literal_meaning: "folded in; entangled within",
      etymology_story: "From Latin implicitus (past participle of implicāre — to enfold, entangle), meaning something wrapped up inside without being spelled out. The meaning is folded into the context rather than laid bare.",
      memory_hook: "IMPLICIT is folded in like a note tucked inside an origami crane — you have to unfold it to find the message.",
    },
    word_family: [
      { word: "implicit", type: "adj", meaning: "suggested without being directly stated" },
      { word: "implicitly", type: "adv", meaning: "in a way that is not directly expressed" },
      { word: "implication", type: "noun", meaning: "a conclusion that can be drawn though not explicitly stated" },
      { word: "imply", type: "verb", meaning: "to suggest something without saying it" },
    ],
  },

  "Implode": {
    word_breakdown: {
      prefix: { part: "im-", meaning: "in, inward", origin: "Latin", family: ["import", "implant", "immerse"] },
      root: { part: "plod/plode", meaning: "to burst, to clap", origin: "Latin plaudere / explodere", family: ["explode", "implode"] },
      suffix: null,
      literal_meaning: "to burst inward",
      etymology_story: "Coined in the 19th century as an antonym of explode, combining im- (inward) with the -plode root (to burst). Where an explosion blasts outward, an implosion collapses inward under pressure.",
      memory_hook: "IMPLODE: an explosion that forgot which direction to go — it turned inward and ate itself.",
    },
    word_family: [
      { word: "implode", type: "verb", meaning: "to collapse inward suddenly" },
      { word: "implosion", type: "noun", meaning: "a sudden inward collapse" },
      { word: "implosive", type: "adj", meaning: "relating to or causing implosion" },
      { word: "explode", type: "verb", meaning: "to burst outward suddenly" },
    ],
  },

  "Inadvertently": {
    word_breakdown: {
      prefix: { part: "in-", meaning: "not", origin: "Latin", family: ["incomplete", "inactive", "insignificant"] },
      root: { part: "advert", meaning: "to turn toward, to notice", origin: "Latin advertere", family: ["advertise", "avert", "divert"] },
      suffix: { part: "-ently", meaning: "in a manner of", origin: "Latin -enter + English -ly", family: ["apparently", "urgently", "persistently"] },
      literal_meaning: "in a manner of not turning toward; without noticing",
      etymology_story: "From Latin inadvertens (not paying attention), built from in- (not) and advertere (to turn the mind toward). To act inadvertently is to act without your attention turned toward what you're doing.",
      memory_hook: "INADVERTENTLY: your brain wasn't ADVERTised about what your hands were doing — so you hit reply all.",
    },
    word_family: [
      { word: "inadvertently", type: "adv", meaning: "without intention; accidentally" },
      { word: "inadvertent", type: "adj", meaning: "not resulting from or achieved through deliberate planning" },
      { word: "inadvertence", type: "noun", meaning: "the state of not paying attention; carelessness" },
      { word: "advertent", type: "adj", meaning: "giving attention; heedful" },
    ],
  },

  "Inchoate": {
    word_breakdown: {
      prefix: null,
      root: { part: "inchoat", meaning: "just begun, not yet harnessed", origin: "Latin inchoare (to begin, to harness a plow)", family: ["inchoative"] },
      suffix: { part: "-e", meaning: "adjective marker", origin: "Latin", family: ["irate", "ornate", "sedate"] },
      literal_meaning: "just harnessed; barely started",
      etymology_story: "From Latin inchoare, originally meaning to hitch up a plow — the very first act of beginning a field's work, before any furrow is even plowed. Inchoate captures that raw, pre-formed moment of starting.",
      memory_hook: "INCHOATE: like a coat that hasn't been sewn yet — you have the fabric, but it's still IN-CHO-ATE (incomplete).",
    },
    word_family: [
      { word: "inchoate", type: "adj", meaning: "just begun and not yet fully formed" },
      { word: "inchoately", type: "adv", meaning: "in an undeveloped or formless manner" },
      { word: "inchoateness", type: "noun", meaning: "the quality of being incipient or undeveloped" },
      { word: "inchoative", type: "adj", meaning: "denoting the beginning of an action (linguistics)" },
    ],
  },

  "Incongruity": {
    word_breakdown: {
      prefix: { part: "in-", meaning: "not", origin: "Latin", family: ["injustice", "inequality", "inconsistency"] },
      root: { part: "congru", meaning: "to come together, to agree", origin: "Latin congruere", family: ["congruent", "congruous", "incongruent"] },
      suffix: { part: "-ity", meaning: "the quality or state of", origin: "Latin -itas", family: ["clarity", "absurdity", "familiarity"] },
      literal_meaning: "the quality of not coming together harmoniously",
      etymology_story: "From Latin incongruitas, combining in- (not) with congruere (to come together, to correspond). Something incongruous is geometrically and philosophically out of place — its pieces don't align.",
      memory_hook: "INCONGRUITY: a penguin in a tuxedo at a beach party — technically formal, but nothing fits.",
    },
    word_family: [
      { word: "incongruity", type: "noun", meaning: "a lack of harmony or consistency between elements" },
      { word: "incongruous", type: "adj", meaning: "not in harmony; out of place" },
      { word: "incongruously", type: "adv", meaning: "in a way that seems out of place" },
      { word: "congruent", type: "adj", meaning: "in agreement or harmony; identical in shape" },
    ],
  },

  "Inconsequential": {
    word_breakdown: {
      prefix: { part: "in-", meaning: "not", origin: "Latin", family: ["inadequate", "incapable", "incomplete"] },
      root: { part: "consequent", meaning: "following as a result", origin: "Latin consequi (to follow after)", family: ["consequence", "consequently", "consequential"] },
      suffix: { part: "-ial", meaning: "relating to", origin: "Latin -ialis", family: ["substantial", "essential", "potential"] },
      literal_meaning: "not relating to any following result; having no consequences",
      etymology_story: "From in- (not) and consequential (having important consequences), rooted in Latin consequi (to follow). Something inconsequential simply doesn't follow from anything meaningful — it matters to no chain of events.",
      memory_hook: "INCONSEQUENTIAL: if you drop it in the ocean of events, not a single ripple follows. Zero consequences, zero drama.",
    },
    word_family: [
      { word: "inconsequential", type: "adj", meaning: "not important or significant" },
      { word: "inconsequentially", type: "adv", meaning: "in a trivial or unimportant way" },
      { word: "consequence", type: "noun", meaning: "a result or effect of an action" },
      { word: "consequential", type: "adj", meaning: "important; following as a result" },
    ],
  },

  "Incorporate": {
    word_breakdown: {
      prefix: { part: "in-", meaning: "into", origin: "Latin", family: ["inject", "infuse", "integrate"] },
      root: { part: "corpor", meaning: "body", origin: "Latin corpus", family: ["corpse", "corporeal", "corps"] },
      suffix: { part: "-ate", meaning: "to make, to cause", origin: "Latin -atus", family: ["activate", "generate", "separate"] },
      literal_meaning: "to make into one body",
      etymology_story: "From Latin incorporare — to form into a body. When you incorporate something, you literally body it into a larger whole, making it one flesh with the host entity.",
      memory_hook: "INCORPORATE: picture ideas being scooped into a single BODY of work — like mixing ingredients until they become one batter.",
    },
    word_family: [
      { word: "incorporate", type: "verb", meaning: "to include something as part of a larger whole" },
      { word: "incorporation", type: "noun", meaning: "the act of including or merging into a whole" },
      { word: "incorporated", type: "adj", meaning: "combined into one body; formed as a corporation" },
      { word: "corporeal", type: "adj", meaning: "relating to a body; physical" },
    ],
  },

  "Indeterminate": {
    word_breakdown: {
      prefix: { part: "in-", meaning: "not", origin: "Latin", family: ["inaccurate", "indefinite", "inexact"] },
      root: { part: "determin", meaning: "to set a boundary, to limit", origin: "Latin determinare", family: ["determine", "determination", "predetermined"] },
      suffix: { part: "-ate", meaning: "having the character of", origin: "Latin -atus", family: ["desolate", "passionate", "moderate"] },
      literal_meaning: "not having set limits or boundaries",
      etymology_story: "From Latin indeterminatus — without fixed limits. Determinare originally meant to mark a boundary (de- + terminus, a border post). Something indeterminate has no boundary post — it just goes on.",
      memory_hook: "INDETERMINATE: the delivery window is 'sometime Tuesday' — no start, no end, no DETERMINATION of when.",
    },
    word_family: [
      { word: "indeterminate", type: "adj", meaning: "not precisely established or defined" },
      { word: "indeterminately", type: "adv", meaning: "in a vague or undefined manner" },
      { word: "determine", type: "verb", meaning: "to establish or decide conclusively" },
      { word: "determination", type: "noun", meaning: "firmness of resolve; the act of establishing something" },
    ],
  },

  "Indigence": {
    word_breakdown: {
      prefix: null,
      root: { part: "indig", meaning: "to be in need, to lack", origin: "Latin indigēre (to need)", family: ["indigent", "indignant"] },
      suffix: { part: "-ence", meaning: "state or condition of", origin: "Latin -entia", family: ["residence", "absence", "patience"] },
      literal_meaning: "the state of being in need",
      etymology_story: "From Latin indigentia (want, need), from indigēre — to lack or be in need of. Over centuries it narrowed to specifically mean extreme material poverty rather than just any kind of want.",
      memory_hook: "INDIGENCE: you're so INDI-GENT (in need) that even the word itself sounds thin and hollow.",
    },
    word_family: [
      { word: "indigence", type: "noun", meaning: "a state of extreme poverty" },
      { word: "indigent", type: "adj", meaning: "poor; lacking the necessities of life" },
      { word: "indigents", type: "noun", meaning: "people living in poverty (plural)" },
    ],
  },

  "Indolent": {
    word_breakdown: {
      prefix: { part: "in-", meaning: "not", origin: "Latin", family: ["insensible", "inert", "inactive"] },
      root: { part: "dol", meaning: "to feel pain, to grieve", origin: "Latin dolēre", family: ["dolor", "condolence", "dolorous"] },
      suffix: { part: "-ent", meaning: "having a quality", origin: "Latin -ens", family: ["patient", "virulent", "prevalent"] },
      literal_meaning: "not feeling pain (and therefore not bothering to move)",
      etymology_story: "From Latin indolens — not feeling pain. The logic: if something doesn't hurt, why do it? Indolent people avoid effort because they feel no urgency — comfortable to the point of inertia.",
      memory_hook: "INDOLENT: so pain-free and comfortable that they won't even DOLE out the minimum effort to get off the couch.",
    },
    word_family: [
      { word: "indolent", type: "adj", meaning: "habitually lazy and avoiding effort" },
      { word: "indolently", type: "adv", meaning: "in a lazy, unhurried manner" },
      { word: "indolence", type: "noun", meaning: "habitual laziness; avoidance of activity" },
      { word: "doleful", type: "adj", meaning: "expressing grief or sorrow" },
    ],
  },

  "Inert": {
    word_breakdown: {
      prefix: { part: "in-", meaning: "not, without", origin: "Latin", family: ["inactive", "inept", "inanimate"] },
      root: { part: "ert", meaning: "skill, art", origin: "Latin ars/artis", family: ["art", "inert", "inertia"] },
      suffix: null,
      literal_meaning: "without skill or active capacity",
      etymology_story: "From Latin iners — unskilled, inactive — combining in- (not) with ars (skill). Something inert is literally skill-less, without the capacity for independent action or reaction.",
      memory_hook: "INERT: it has no ART of movement — just lies there like a rock that has given up on being a rock.",
    },
    word_family: [
      { word: "inert", type: "adj", meaning: "lacking the ability to move or act; chemically inactive" },
      { word: "inertia", type: "noun", meaning: "tendency to remain at rest or in uniform motion; resistance to change" },
      { word: "inertly", type: "adv", meaning: "in a motionless or inactive manner" },
      { word: "inertness", type: "noun", meaning: "the quality of being inert" },
    ],
  },

  "Ingenuous": {
    word_breakdown: {
      prefix: null,
      root: { part: "ingenu", meaning: "native-born, freeborn, frank", origin: "Latin ingenuus (native, freeborn, noble)", family: ["genuine", "ingenue", "ingenious"] },
      suffix: { part: "-ous", meaning: "full of, having the quality of", origin: "Latin -osus", family: ["generous", "famous", "nervous"] },
      literal_meaning: "having the quality of a freeborn person; naturally open",
      etymology_story: "From Latin ingenuus — native-born and therefore frank and free, uncontaminated by servile habits. A freeborn Roman citizen was expected to be straightforwardly honest; centuries later, the word came to describe that open, unguarded candor.",
      memory_hook: "INGENUOUS: think of a kid who hasn't learned to lie yet — pure, open, saying whatever's on their mind with zero filter.",
    },
    word_family: [
      { word: "ingenuous", type: "adj", meaning: "innocent and candid; naively frank" },
      { word: "ingenuously", type: "adv", meaning: "in an open and innocent manner" },
      { word: "ingenuousness", type: "noun", meaning: "the quality of being innocent and candid" },
      { word: "disingenuous", type: "adj", meaning: "not candid; having a hidden motive" },
    ],
  },

  "Inherent": {
    word_breakdown: {
      prefix: { part: "in-", meaning: "in, within", origin: "Latin", family: ["internal", "innate", "indwell"] },
      root: { part: "haer", meaning: "to stick, to cling", origin: "Latin haerēre", family: ["adhere", "cohere", "cohesion"] },
      suffix: { part: "-ent", meaning: "having a quality", origin: "Latin -ens", family: ["coherent", "adherent", "persistent"] },
      literal_meaning: "sticking within; clinging to the inside",
      etymology_story: "From Latin inhaerēre — to stick in or cling to. An inherent quality is one so thoroughly stuck inside something that it cannot be removed without changing the fundamental nature of the thing.",
      memory_hook: "INHERENT: it's STUCK IN there like a tattoo on the soul — you can't just wash it off, it's part of the fabric.",
    },
    word_family: [
      { word: "inherent", type: "adj", meaning: "existing as a permanent, natural characteristic" },
      { word: "inherently", type: "adv", meaning: "in a way that is permanent and inseparable" },
      { word: "inhere", type: "verb", meaning: "to be a permanent or essential attribute" },
      { word: "cohere", type: "verb", meaning: "to stick together; to be logically consistent" },
    ],
  },

  "Innocuous": {
    word_breakdown: {
      prefix: { part: "in-", meaning: "not", origin: "Latin", family: ["inoffensive", "innocuous", "innocent"] },
      root: { part: "noc", meaning: "to harm", origin: "Latin nocēre", family: ["nocuous", "noxious", "innocent", "obnoxious"] },
      suffix: { part: "-uous", meaning: "having the quality of", origin: "Latin -uus + -osus", family: ["conspicuous", "ambiguous", "continuous"] },
      literal_meaning: "not having the quality of harm",
      etymology_story: "From Latin innocuus — harmless, combining in- (not) with nocēre (to harm). It's closely related to innocent (not guilty of harm) but more about practical danger than moral guilt.",
      memory_hook: "INNOCUOUS: so harmless it's basically a PILLOW — no NOC(uous) punch whatsoever.",
    },
    word_family: [
      { word: "innocuous", type: "adj", meaning: "not harmful or offensive" },
      { word: "innocuously", type: "adv", meaning: "in a harmless manner" },
      { word: "innocuousness", type: "noun", meaning: "the quality of being harmless" },
      { word: "noxious", type: "adj", meaning: "harmful or poisonous" },
    ],
  },

  "Insensible": {
    word_breakdown: {
      prefix: { part: "in-", meaning: "not", origin: "Latin", family: ["inactive", "incapable", "insensitive"] },
      root: { part: "sens", meaning: "to feel, to perceive", origin: "Latin sentire / sensus", family: ["sense", "sensory", "sensation"] },
      suffix: { part: "-ible", meaning: "capable of", origin: "Latin -ibilis", family: ["sensible", "visible", "audible"] },
      literal_meaning: "not capable of feeling or perception",
      etymology_story: "From Latin insensibilis — unable to feel. Built from in- (not) and sensibilis (capable of feeling), from sentire (to feel). It covers both physical unconsciousness and emotional numbness from overexposure.",
      memory_hook: "INSENSIBLE: your SENSE detector is offline — you've been so bombarded by coffee that you can't even taste it anymore.",
    },
    word_family: [
      { word: "insensible", type: "adj", meaning: "unaware or unconscious; unable to feel" },
      { word: "insensibly", type: "adv", meaning: "in a way that cannot be perceived; imperceptibly" },
      { word: "sensible", type: "adj", meaning: "able to feel; having good judgment" },
      { word: "sensation", type: "noun", meaning: "a physical feeling or perception" },
    ],
  },

  "Insinuate": {
    word_breakdown: {
      prefix: { part: "in-", meaning: "into", origin: "Latin", family: ["inject", "insert", "infuse"] },
      root: { part: "sinuate", meaning: "to wind, to curve", origin: "Latin sinuare (from sinus, a curve or bend)", family: ["sinuous", "sinus", "insinuation"] },
      suffix: { part: "-ate", meaning: "to cause, to make", origin: "Latin -atus", family: ["indicate", "navigate", "separate"] },
      literal_meaning: "to wind oneself into (by curving around)",
      etymology_story: "From Latin insinuare — to wind into, to introduce craftily. The root sinus means a curve or fold; to insinuate is to curve yourself subtly into a position or a person's mind, bypassing the front door.",
      memory_hook: "INSINUATE: like a snake (SINU-ate) slithering through the grass — you never see it coming directly, just the trail it leaves in the mind.",
    },
    word_family: [
      { word: "insinuate", type: "verb", meaning: "to hint at something unpleasant indirectly" },
      { word: "insinuation", type: "noun", meaning: "an indirect or subtle reference, often unpleasant" },
      { word: "insinuating", type: "adj", meaning: "tending to suggest ideas subtly and indirectly" },
      { word: "sinuous", type: "adj", meaning: "having many curves; winding" },
    ],
  },

  "Insipid": {
    word_breakdown: {
      prefix: { part: "in-", meaning: "not", origin: "Latin", family: ["insensible", "inert", "innocuous"] },
      root: { part: "sapid", meaning: "tasty, having flavor", origin: "Latin sapidus (from sapere, to taste or be wise)", family: ["sapid", "sapient", "savor"] },
      suffix: null,
      literal_meaning: "not tasty; without flavor",
      etymology_story: "From Latin insipidus — tasteless, from in- (not) and sapidus (tasty), related to sapere (to taste, to be wise). The same root that gives us 'wisdom' (sapience) is about being able to taste and discern — insipid lacks both flavor and stimulus.",
      memory_hook: "INSIPID: SIP it and feel nothing — like drinking warm tap water when you needed espresso.",
    },
    word_family: [
      { word: "insipid", type: "adj", meaning: "lacking flavor or interest; dull and bland" },
      { word: "insipidly", type: "adv", meaning: "in a dull, flavorless manner" },
      { word: "insipidity", type: "noun", meaning: "the quality of being bland and uninteresting" },
      { word: "sapid", type: "adj", meaning: "having a strong, pleasant flavor; interesting" },
    ],
  },

  "Insularity": {
    word_breakdown: {
      prefix: null,
      root: { part: "insul", meaning: "island", origin: "Latin insula (island)", family: ["insulate", "insulin", "peninsula", "isle"] },
      suffix: { part: "-arity", meaning: "state or quality of", origin: "Latin -aritas", family: ["singularity", "familiarity", "regularity"] },
      literal_meaning: "the quality of being island-like; isolated and self-contained",
      etymology_story: "From Latin insularis (of an island), from insula (island). Islands are naturally cut off from the mainland — insularity describes a mind that has built its own moat, cutting itself off from outside ideas and cultures.",
      memory_hook: "INSULARITY: picture a mind as a tiny ISLAND surrounded by water — no bridges, no boats, no visitors, just the same views forever.",
    },
    word_family: [
      { word: "insularity", type: "noun", meaning: "narrow-mindedness and isolation from outside perspectives" },
      { word: "insular", type: "adj", meaning: "relating to an island; narrow-minded and isolated" },
      { word: "insularly", type: "adv", meaning: "in a narrow-minded, isolated manner" },
      { word: "insulate", type: "verb", meaning: "to protect or isolate from outside influences or conditions" },
    ],
  },

  "Intractable": {
    word_breakdown: {
      prefix: { part: "in-", meaning: "not", origin: "Latin", family: ["inflexible", "immovable", "insoluble"] },
      root: { part: "tract", meaning: "to pull, to draw", origin: "Latin trahere / tractare", family: ["traction", "tractable", "attract"] },
      suffix: { part: "-able", meaning: "capable of being", origin: "Latin -abilis", family: ["manageable", "controllable", "workable"] },
      literal_meaning: "not capable of being pulled or drawn along",
      etymology_story: "From Latin intractabilis — unmanageable, combining in- (not) and tractabilis (manageable, handleable). Tractare means to pull or handle — an intractable problem refuses to be pulled where you want it to go.",
      memory_hook: "INTRACTABLE: you grab its TRACTOR beam and try to pull it forward, but it sits there like a stubborn mule in concrete shoes.",
    },
    word_family: [
      { word: "intractable", type: "adj", meaning: "difficult to control or solve; stubbornly resistant" },
      { word: "intractably", type: "adv", meaning: "in a way that resists management or resolution" },
      { word: "tractable", type: "adj", meaning: "easy to manage or deal with" },
      { word: "traction", type: "noun", meaning: "the grip of wheels on a surface; progress in an undertaking" },
    ],
  },

  "Intransigence": {
    word_breakdown: {
      prefix: { part: "in-", meaning: "not", origin: "Latin", family: ["inflexible", "irreconcilable", "intractable"] },
      root: { part: "transig", meaning: "to transact, to come to terms", origin: "Latin transigere (to drive through, settle)", family: ["transact", "transaction"] },
      suffix: { part: "-ence", meaning: "state or quality of", origin: "Latin -entia", family: ["insistence", "persistence", "resistance"] },
      literal_meaning: "the state of not coming to terms",
      etymology_story: "From Spanish intransigente (uncompromising political faction, 1870s), from Latin intransigentem — not settling, from in- (not) + transigere (to settle an affair). The word entered English straight from 19th-century politics.",
      memory_hook: "INTRANSIGENCE: they won't TRANS-act, won't TRANS-fer, won't TRANS-form — they just sit there, absolutely immovable.",
    },
    word_family: [
      { word: "intransigence", type: "noun", meaning: "stubborn refusal to change one's views or compromise" },
      { word: "intransigent", type: "adj", meaning: "unwilling to compromise or change" },
      { word: "intransigently", type: "adv", meaning: "in an uncompromising manner" },
      { word: "transact", type: "verb", meaning: "to carry out or conduct business or dealings" },
    ],
  },

  "Inundate": {
    word_breakdown: {
      prefix: { part: "in-", meaning: "in, into", origin: "Latin", family: ["infuse", "immerse", "inject"] },
      root: { part: "und", meaning: "wave, water", origin: "Latin unda (wave)", family: ["undulate", "abound", "abundant", "redundant"] },
      suffix: { part: "-ate", meaning: "to cause, to do", origin: "Latin -atus", family: ["flood", "saturate", "permeate"] },
      literal_meaning: "to cause waves to flow in; to flood",
      etymology_story: "From Latin inundare — to flow over in waves, from in- (into) and unda (wave). Romans used it for literal flooding; we use it for anything that overwhelms in a wave-like torrent.",
      memory_hook: "INUNDATE: imagine UNDulating waves of emails crashing over your head — you're underwater in your inbox.",
    },
    word_family: [
      { word: "inundate", type: "verb", meaning: "to overwhelm with a large quantity; to flood" },
      { word: "inundation", type: "noun", meaning: "a flood; an overwhelming deluge" },
      { word: "undulate", type: "verb", meaning: "to move in a wave-like motion" },
      { word: "abundant", type: "adj", meaning: "existing in large quantities; plentiful" },
    ],
  },

  "Inured": {
    word_breakdown: {
      prefix: { part: "in-", meaning: "in, into", origin: "Old French/Latin", family: ["involve", "embed", "immerse"] },
      root: { part: "ure", meaning: "use, practice, work", origin: "Old French oeuvre / Latin opera", family: ["manure", "inure"] },
      suffix: { part: "-d", meaning: "past tense / past participle marker", origin: "English", family: ["accustomed", "hardened", "adapted"] },
      literal_meaning: "brought into practice; worked into habit",
      etymology_story: "From Anglo-French en ure (in practice/use), from Old French oeuvre (work, practice). To be inured is to have been put through the practice so many times that you're no longer bothered by it.",
      memory_hook: "INURED: you've been LURED IN to the discomfort so many times that it now feels like home.",
    },
    word_family: [
      { word: "inured", type: "adj", meaning: "accustomed or hardened to something unpleasant" },
      { word: "inure", type: "verb", meaning: "to accustom someone to something painful or difficult" },
      { word: "inurement", type: "noun", meaning: "the state of being accustomed to hardship" },
    ],
  },

  "Invective": {
    word_breakdown: {
      prefix: { part: "in-", meaning: "against, into", origin: "Latin", family: ["inveigh", "invade", "invoke"] },
      root: { part: "vect", meaning: "to carry, to convey", origin: "Latin vehere / vectum", family: ["vehicle", "vector", "convection"] },
      suffix: { part: "-ive", meaning: "relating to; tending toward", origin: "Latin -ivus", family: ["aggressive", "offensive", "abusive"] },
      literal_meaning: "carried in (against someone); attacking language",
      etymology_story: "From Latin invectiva (oratio) — abusive speech, from invehere (to carry in against, to attack). In ancient rhetoric, invective was a formal oratorical attack on a person's character.",
      memory_hook: "INVECTIVE: verbal missiles CARRIED IN and launched against someone — all noise, heat, and fury aimed directly at you.",
    },
    word_family: [
      { word: "invective", type: "noun", meaning: "strongly abusive or harshly critical language" },
      { word: "inveigh", type: "verb", meaning: "to speak or write about something with great hostility" },
      { word: "vituperative", type: "adj", meaning: "bitter and abusive in language" },
      { word: "vector", type: "noun", meaning: "something that carries or transmits" },
    ],
  },

  "Irascible": {
    word_breakdown: {
      prefix: null,
      root: { part: "irasc", meaning: "to grow angry", origin: "Latin irasci (from ira, anger)", family: ["ire", "irate", "irascible"] },
      suffix: { part: "-ible", meaning: "capable of, tending to", origin: "Latin -ibilis", family: ["flexible", "combustible", "collapsible"] },
      literal_meaning: "capable of growing angry; prone to rage",
      etymology_story: "From Latin irascibilis — prone to anger, from irasci (to grow angry), from ira (anger, wrath). The same ira gives us 'irate' — irascible just means you hit that irate state at the slightest provocation.",
      memory_hook: "IRASCIBLE: one tiny RASCAL stepping on their lawn and they ERUPT — anger is basically their factory setting.",
    },
    word_family: [
      { word: "irascible", type: "adj", meaning: "easily provoked into anger; hot-tempered" },
      { word: "irascibly", type: "adv", meaning: "in an easily angered manner" },
      { word: "irascibility", type: "noun", meaning: "tendency to be easily angered" },
      { word: "irate", type: "adj", meaning: "feeling great anger" },
    ],
  },

  "Irresolute": {
    word_breakdown: {
      prefix: { part: "ir-", meaning: "not (variant of in- before r)", origin: "Latin", family: ["irregular", "irrefutable", "irreversible"] },
      root: { part: "resolut", meaning: "loosened, solved, decided", origin: "Latin resolvere (to loosen, to settle)", family: ["resolve", "resolution", "resolute"] },
      suffix: { part: "-e", meaning: "adjective marker", origin: "Latin", family: ["absolute", "dissolute", "desolate"] },
      literal_meaning: "not loosened; not settled or decided",
      etymology_story: "From Latin irresolatus — not resolved. Resolvere meant to loosen or untangle, and a resolution was the untangling of a problem. Someone irresolute remains all tangled up, unable to pick a direction.",
      memory_hook: "IRRESOLUTE: they RESOLVE and UN-RESOLVE the same decision 40 times — the knot never gets untied.",
    },
    word_family: [
      { word: "irresolute", type: "adj", meaning: "unable to make decisions; indecisive" },
      { word: "irresolutely", type: "adv", meaning: "in an indecisive, wavering manner" },
      { word: "irresolution", type: "noun", meaning: "indecisiveness; inability to commit to a choice" },
      { word: "resolute", type: "adj", meaning: "admirably purposeful and determined" },
    ],
  },

  "Itinerary": {
    word_breakdown: {
      prefix: null,
      root: { part: "itiner", meaning: "journey, road", origin: "Latin iter / itineris (a going, a journey)", family: ["itinerant", "itinerary"] },
      suffix: { part: "-ary", meaning: "relating to; a place or thing connected with", origin: "Latin -arium", family: ["library", "glossary", "sanctuary"] },
      literal_meaning: "a thing relating to a journey",
      etymology_story: "From Latin itinerarium — an account of a road or journey, from iter (a going). Roman soldiers used itineraries as road guides; today it's the schedule you build for your vacation.",
      memory_hook: "ITINERARY: IT-IN-ER-ARY: IT's the plan IN-ERy detail of your journey — a road map with color-coded time slots.",
    },
    word_family: [
      { word: "itinerary", type: "noun", meaning: "a detailed plan or route for a journey" },
      { word: "itinerant", type: "adj", meaning: "traveling from place to place" },
      { word: "itinerant", type: "noun", meaning: "a person who travels from place to place" },
    ],
  },

  "Laconic": {
    word_breakdown: {
      prefix: null,
      root: { part: "lakon", meaning: "Laconian; of Sparta", origin: "Greek Lakōn (Spartan)", family: ["Laconia", "laconic"] },
      suffix: { part: "-ic", meaning: "relating to; of the nature of", origin: "Greek -ikos", family: ["ironic", "heroic", "iconic"] },
      literal_meaning: "in the style of a Spartan",
      etymology_story: "From Greek Lakōnikos — of or like Lakonia (Sparta). The Spartans were famous for blunt, minimal speech — when Philip of Macedon threatened 'If I enter Laconia, I will raze it to the ground,' the Spartans replied simply: 'If.'",
      memory_hook: "LACONIC: a SPARTAN speaker — they wasted not a SINGLE word, the way Spartans wasted not a single arrow.",
    },
    word_family: [
      { word: "laconic", type: "adj", meaning: "using very few words; brief and concise" },
      { word: "laconically", type: "adv", meaning: "in a brief, terse manner" },
      { word: "laconism", type: "noun", meaning: "the practice of using concise, pithy speech" },
    ],
  },

  "Lassitude": {
    word_breakdown: {
      prefix: null,
      root: { part: "lass", meaning: "weary, faint", origin: "Latin lassus (weary, tired)", family: ["lassitude", "alas"] },
      suffix: { part: "-itude", meaning: "state or condition of", origin: "Latin -itudo", family: ["gratitude", "magnitude", "solitude"] },
      literal_meaning: "the state of being weary",
      etymology_story: "From Latin lassitudo — weariness, from lassus (weary). Related to the Proto-Indo-European root meaning 'slack or loose' — lassitude is the feeling of every muscle going slack from exhaustion.",
      memory_hook: "LASSITUDE: your body LASSO-ed all your energy and dragged it away — you're so tired the word itself sounds heavy and slow.",
    },
    word_family: [
      { word: "lassitude", type: "noun", meaning: "physical or mental weariness; lack of energy" },
      { word: "lax", type: "adj", meaning: "not strict; loose and slack" },
      { word: "languid", type: "adj", meaning: "displaying little energy; weak and slow" },
    ],
  },

  "Latent": {
    word_breakdown: {
      prefix: null,
      root: { part: "lat", meaning: "to be hidden, to lurk", origin: "Latin latēre (to lie hidden)", family: ["latent", "latency", "latescent"] },
      suffix: { part: "-ent", meaning: "having the quality of", origin: "Latin -ens", family: ["dormant", "virulent", "patient"] },
      literal_meaning: "lying hidden; lurking unseen",
      etymology_story: "From Latin latentem (present participle of latēre — to lie hidden). The same root appears in 'latency' in computing — the hidden delay before something springs into action.",
      memory_hook: "LATENT: it's LATE to the party of existence — hiding in the shadows until the right conditions invite it out.",
    },
    word_family: [
      { word: "latent", type: "adj", meaning: "present but not yet active or developed; dormant" },
      { word: "latency", type: "noun", meaning: "the state of being hidden or the delay before activation" },
      { word: "latently", type: "adv", meaning: "in a hidden or dormant manner" },
    ],
  },

  "Laud": {
    word_breakdown: {
      prefix: null,
      root: { part: "laud", meaning: "praise, glory", origin: "Latin laus / laudis (praise)", family: ["laudatory", "applaud", "laud", "laudable"] },
      suffix: null,
      literal_meaning: "praise",
      etymology_story: "From Latin laudare — to praise, from laus (praise, glory). The same root gives us 'applaud' (to praise with clapping) and 'laudatory' (full of praise). Romans praised their gods with laudes — songs of glory.",
      memory_hook: "LAUD: think APPLAUD without the AP — clap your hands and raise your voice to LAUD someone's work.",
    },
    word_family: [
      { word: "laud", type: "verb", meaning: "to praise someone highly and enthusiastically" },
      { word: "laudable", type: "adj", meaning: "deserving praise and commendation" },
      { word: "laudatory", type: "adj", meaning: "expressing or giving praise" },
      { word: "applaud", type: "verb", meaning: "to show approval by clapping" },
    ],
  },

  "Lethargic": {
    word_breakdown: {
      prefix: null,
      root: { part: "lethargi", meaning: "forgetfulness, drowsiness", origin: "Greek lēthargos (from lēthē, forgetfulness + argos, idle)", family: ["lethargy", "lethargic"] },
      suffix: { part: "-ic", meaning: "of or relating to", origin: "Greek -ikos", family: ["energetic", "pathetic", "frantic"] },
      literal_meaning: "of or relating to forgetful idleness",
      etymology_story: "From Greek lēthargos — forgetful and idle, combining lēthē (forgetfulness, the mythical river of oblivion) and argos (idle). A lethargic person has metaphorically drunk from the river Lethe — forgetting even the motivation to move.",
      memory_hook: "LETHARGIC: they drank from the river LETHE (oblivion) and forgot that they had places to go, things to do.",
    },
    word_family: [
      { word: "lethargic", type: "adj", meaning: "abnormally drowsy and lacking energy" },
      { word: "lethargically", type: "adv", meaning: "in a sluggish, energy-drained manner" },
      { word: "lethargy", type: "noun", meaning: "a lack of energy and enthusiasm; sluggish state" },
    ],
  },

  "Levee": {
    word_breakdown: {
      prefix: null,
      root: { part: "lev", meaning: "to raise, to lift", origin: "French lever (to raise), from Latin levare", family: ["lever", "levitate", "relieve", "elevate"] },
      suffix: { part: "-ee", meaning: "thing that performs or is related to the action", origin: "French -ée", family: ["levee", "fiancée", "puree"] },
      literal_meaning: "a raised thing; an embankment raised up",
      etymology_story: "From French levée — something raised, from lever (to raise). A levee is literally an earthwork raised up along a riverbank to keep the water in its place and off the surrounding land.",
      memory_hook: "LEVEE: LEVErage the earth UP into a wall — you RAISE the land so the river can't RAISE its water onto yours.",
    },
    word_family: [
      { word: "levee", type: "noun", meaning: "an embankment built along a river to prevent flooding" },
      { word: "lever", type: "noun", meaning: "a rigid bar used to lift or move things" },
      { word: "elevate", type: "verb", meaning: "to raise to a higher position or level" },
      { word: "levitate", type: "verb", meaning: "to rise and hover in the air" },
    ],
  },

  "Levity": {
    word_breakdown: {
      prefix: null,
      root: { part: "lev", meaning: "light in weight", origin: "Latin levis (light)", family: ["levitate", "alleviate", "relieve", "lever"] },
      suffix: { part: "-ity", meaning: "the quality or state of", origin: "Latin -itas", family: ["gravity", "brevity", "clarity"] },
      literal_meaning: "the quality of being light (in spirit)",
      etymology_story: "From Latin levitas — lightness, from levis (light in weight). Levity is the spiritual antonym of gravity — where gravity pulls everything down into seriousness, levity lifts it up into humor and lightness.",
      memory_hook: "LEVITY vs GRAVITY: LEVITY floats upward on laughter while gravity pulls everything into solemn seriousness. They're opposite ends of a cosmic see-saw.",
    },
    word_family: [
      { word: "levity", type: "noun", meaning: "the treatment of serious matters with humor or lightness" },
      { word: "levitate", type: "verb", meaning: "to rise and float in the air" },
      { word: "alleviate", type: "verb", meaning: "to make suffering or a problem less severe" },
      { word: "gravity", type: "noun", meaning: "extreme importance; the force of attraction pulling things down" },
    ],
  },

  "Log": {
    word_breakdown: {
      prefix: null,
      root: { part: "log", meaning: "a cut piece of wood; record", origin: "Middle English logge (a heavy piece of wood); later nautical use of logbook", family: ["log", "logbook", "login"] },
      suffix: null,
      literal_meaning: "a piece of wood used to measure speed; hence, a record",
      etymology_story: "Originally a heavy piece of wood thrown overboard to measure a ship's speed — sailors watched how fast the rope tied to it paid out. The 'logbook' recorded those measurements, and over time 'log' came to mean any systematic record.",
      memory_hook: "LOG: sailors tossed a wooden LOG overboard and timed it — that timing record became the LOGBOOK, and the word stuck for any kind of record.",
    },
    word_family: [
      { word: "log", type: "verb", meaning: "to make an official record of events" },
      { word: "log", type: "noun", meaning: "an official record; a section of a tree trunk" },
      { word: "logbook", type: "noun", meaning: "a book for recording events or data systematically" },
      { word: "login", type: "noun", meaning: "the act of entering a system using credentials" },
    ],
  },

  "Loquacious": {
    word_breakdown: {
      prefix: null,
      root: { part: "loquaci", meaning: "talking, speaking", origin: "Latin loquax (talkative), from loqui (to speak)", family: ["eloquent", "colloquial", "soliloquy", "loquacious"] },
      suffix: { part: "-ous", meaning: "full of; having the quality of", origin: "Latin -osus", family: ["verbose", "garrulous", "voluminous"] },
      literal_meaning: "full of speech; given to talking",
      etymology_story: "From Latin loquax — talkative, from loqui (to speak). The same root gives us 'eloquent' (speaking out beautifully) and 'soliloquy' (speaking alone). Loquacious goes further — not just speaking, but speaking a LOT.",
      memory_hook: "LOQUACIOUS: they LOCO-mote with their MOUTH — words just keep coming out like a runaway train with no brakes.",
    },
    word_family: [
      { word: "loquacious", type: "adj", meaning: "tending to talk a great deal and at length" },
      { word: "loquaciously", type: "adv", meaning: "in a very talkative manner" },
      { word: "loquacity", type: "noun", meaning: "the quality of talking a great deal" },
      { word: "eloquent", type: "adj", meaning: "fluent and persuasive in speech or writing" },
    ],
  },

  "Lucid": {
    word_breakdown: {
      prefix: null,
      root: { part: "luc", meaning: "light", origin: "Latin lux / lucis (light)", family: ["lucid", "lucent", "elucidate", "translucent"] },
      suffix: { part: "-id", meaning: "having a quality", origin: "Latin -idus", family: ["rapid", "vivid", "solid"] },
      literal_meaning: "having the quality of light; bright and clear",
      etymology_story: "From Latin lucidus — bright, clear, from lux (light). To be lucid is to shine light on something, making it transparent and easy to see through — whether an explanation or a mind recovering from confusion.",
      memory_hook: "LUCID: like a LIGHT switched on in a dark room — suddenly everything is visible, clear, and makes perfect sense.",
    },
    word_family: [
      { word: "lucid", type: "adj", meaning: "expressed clearly; mentally clear and rational" },
      { word: "lucidly", type: "adv", meaning: "in a clear and coherent manner" },
      { word: "lucidity", type: "noun", meaning: "clarity of thought and expression" },
      { word: "elucidate", type: "verb", meaning: "to explain or make something clear" },
    ],
  },

  "Luminous": {
    word_breakdown: {
      prefix: null,
      root: { part: "lumin", meaning: "light", origin: "Latin lumen / luminis (light)", family: ["luminary", "luminosity", "illuminate", "luminescent"] },
      suffix: { part: "-ous", meaning: "full of; having the quality of", origin: "Latin -osus", family: ["radiant", "glorious", "notorious"] },
      literal_meaning: "full of light; emitting light",
      etymology_story: "From Latin luminosus — full of light, from lumen (light). While lux is the flash of light, lumen is the sustained glow — a luminous thing radiates continuously, bathing everything around it.",
      memory_hook: "LUMINOUS: imagine LUMEN (light units) pouring out of something — not a flicker but a full, sustained GLOW that turns night into day.",
    },
    word_family: [
      { word: "luminous", type: "adj", meaning: "full of or emitting bright, glowing light" },
      { word: "luminously", type: "adv", meaning: "in a bright, glowing manner" },
      { word: "luminosity", type: "noun", meaning: "the quality of emitting light; brilliance" },
      { word: "illuminate", type: "verb", meaning: "to light up; to clarify or enlighten" },
    ],
  },

  "Magnanimity": {
    word_breakdown: {
      prefix: null,
      root: { part: "magnanim", meaning: "great soul", origin: "Latin magnus (great) + animus (soul, spirit)", family: ["magnanimous", "magnanimity", "animate", "magnify"] },
      suffix: { part: "-ity", meaning: "the quality or state of", origin: "Latin -itas", family: ["generosity", "nobility", "charity"] },
      literal_meaning: "the quality of having a great soul",
      etymology_story: "From Latin magnanimus — great-souled, combining magnus (great) and animus (soul). Aristotle defined magnanimity as the virtue of the person who claims great things and deserves them — a noble expansiveness of spirit.",
      memory_hook: "MAGNANIMITY: a MAGNI-fied ANIMUS (soul) — their spirit is so large it has room to forgive even those who wronged them.",
    },
    word_family: [
      { word: "magnanimity", type: "noun", meaning: "generous, noble, and forgiving spirit" },
      { word: "magnanimous", type: "adj", meaning: "very generous or forgiving; noble-minded" },
      { word: "magnanimously", type: "adv", meaning: "in a generous and forgiving manner" },
      { word: "animate", type: "verb", meaning: "to bring to life or give spirit to" },
    ],
  },

  "Malingerer": {
    word_breakdown: {
      prefix: null,
      root: { part: "malinger", meaning: "to pretend illness to avoid duty", origin: "French malingre (sickly, weak), possibly from mal (bad) + Old French heingre (thin, haggard)", family: ["malinger", "malingering"] },
      suffix: { part: "-er", meaning: "one who performs the action", origin: "Old English -ere", family: ["wanderer", "loiterer", "impostor"] },
      literal_meaning: "one who pretends to be sickly",
      etymology_story: "From French malingre (sickly), with disputed origins — possibly mal (bad) + haingre (lean, wretched). A malingerer has weaponized the appearance of sickness as a shield against work.",
      memory_hook: "MALINGERER: MAL (bad) + LINGER — they LINGER around doing nothing and it's genuinely BAD behavior dressed up as a sick day.",
    },
    word_family: [
      { word: "malingerer", type: "noun", meaning: "a person who pretends to be ill to avoid work" },
      { word: "malinger", type: "verb", meaning: "to pretend illness in order to escape work or duty" },
      { word: "malingering", type: "noun", meaning: "the act of feigning illness to avoid responsibilities" },
    ],
  },

  "Malleable": {
    word_breakdown: {
      prefix: null,
      root: { part: "malle", meaning: "hammer", origin: "Latin malleus (hammer)", family: ["mallet", "malleable", "malleolus"] },
      suffix: { part: "-able", meaning: "capable of being", origin: "Latin -abilis", family: ["shapeable", "workable", "bendable"] },
      literal_meaning: "capable of being hammered (into shape)",
      etymology_story: "From Medieval Latin malleabilis — able to be hammered, from malleus (hammer). Metalworkers called gold malleable because it could be beaten thin without cracking — the word then spread to people and ideas that can similarly be reshaped.",
      memory_hook: "MALLEABLE: a MALLET hits it and instead of cracking, it BENDS — like gold being hammered into a crown.",
    },
    word_family: [
      { word: "malleable", type: "adj", meaning: "capable of being shaped or influenced without breaking" },
      { word: "malleability", type: "noun", meaning: "the quality of being easily shaped or influenced" },
      { word: "mallet", type: "noun", meaning: "a hammer with a large, usually wooden head" },
    ],
  },

  "Maverick": {
    word_breakdown: {
      prefix: null,
      root: { part: "maverick", meaning: "unbranded cattle; independent person", origin: "Samuel Maverick (1803–1870), Texas rancher who didn't brand his cattle", family: ["maverick"] },
      suffix: null,
      literal_meaning: "an unbranded animal; one who refuses to be marked by the herd",
      etymology_story: "Named after Samuel Augustus Maverick, a Texas lawyer and rancher who famously refused to brand his cattle. His unbranded calves wandered free, and his name became synonymous with anyone who refuses to be labeled or corralled.",
      memory_hook: "MAVERICK: imagine a calf with NO brand roaming where it pleases — that's a maverick: unclaimed, uncontrolled, doing whatever it wants.",
    },
    word_family: [
      { word: "maverick", type: "noun", meaning: "an independent-minded person who refuses to conform" },
      { word: "maverick", type: "adj", meaning: "showing independence of thought and action" },
    ],
  },

  "Mendacious": {
    word_breakdown: {
      prefix: null,
      root: { part: "mendac", meaning: "lie, falsehood", origin: "Latin mendax / mendacis (lying, false)", family: ["mendacity", "mendacious", "amend"] },
      suffix: { part: "-ious", meaning: "having the quality of", origin: "Latin -iosus", family: ["suspicious", "ferocious", "voracious"] },
      literal_meaning: "having the quality of lying",
      etymology_story: "From Latin mendaciosus — full of lies, from mendax (lying), related to mendum (a fault or defect). The Romans saw lying as a moral defect — mendacious literally means someone built around that flaw.",
      memory_hook: "MENDACIOUS: they MENd the truth with a web of LIES — every sentence is a little patch covering the last untruth.",
    },
    word_family: [
      { word: "mendacious", type: "adj", meaning: "habitually untruthful; given to lying" },
      { word: "mendaciously", type: "adv", meaning: "in a dishonest, lying manner" },
      { word: "mendacity", type: "noun", meaning: "the tendency to be dishonest; a lie" },
    ],
  },

  "Metamorphosis": {
    word_breakdown: {
      prefix: { part: "meta-", meaning: "change, beyond", origin: "Greek meta (after, beyond, change)", family: ["metaphor", "metabolism", "metacognition"] },
      root: { part: "morph", meaning: "form, shape", origin: "Greek morphē (form, shape)", family: ["morphology", "amorphous", "polymorphic"] },
      suffix: { part: "-osis", meaning: "process or condition", origin: "Greek -ōsis", family: ["osmosis", "diagnosis", "neurosis"] },
      literal_meaning: "the process of changing form",
      etymology_story: "From Greek metamorphōsis — transformation, from meta- (change) and morphē (form). Ovid's Metamorphoses catalogued myths of divine transformation; today we use it for any profound change of form or character.",
      memory_hook: "METAMORPHOSIS: META (change) + MORPH (form) + OSIS (process) — a caterpillar's ultimate glow-up, written in Greek.",
    },
    word_family: [
      { word: "metamorphosis", type: "noun", meaning: "a complete and dramatic transformation of form or character" },
      { word: "metamorphose", type: "verb", meaning: "to undergo or cause to undergo metamorphosis" },
      { word: "morphology", type: "noun", meaning: "the study of the forms and structures of things" },
      { word: "amorphous", type: "adj", meaning: "without a clearly defined shape or form" },
    ],
  },

  "Meticulous": {
    word_breakdown: {
      prefix: null,
      root: { part: "meticulose", meaning: "fearful, timid", origin: "Latin metus (fear) + -culosus (diminutive of concern)", family: ["meticulous", "timid"] },
      suffix: { part: "-ous", meaning: "having the quality of", origin: "Latin -osus", family: ["scrupulous", "fastidious", "rigorous"] },
      literal_meaning: "full of fear (of making a mistake)",
      etymology_story: "From Latin meticulosus — fearful, timid, from metus (fear). The word started meaning 'overly anxious' and shifted toward 'careful and precise' — the logic being that extreme carefulness comes from fear of getting something wrong.",
      memory_hook: "METICULOUS: they're so afraid of mistakes (METI = fear) that they check everything three times with a magnifying glass and a ruler.",
    },
    word_family: [
      { word: "meticulous", type: "adj", meaning: "showing great attention to detail; painstakingly careful" },
      { word: "meticulously", type: "adv", meaning: "in a very careful, precise manner" },
      { word: "meticulousness", type: "noun", meaning: "the quality of being extremely careful and precise" },
    ],
  },

  "Misanthrope": {
    word_breakdown: {
      prefix: { part: "mis-", meaning: "hatred of", origin: "Greek misein (to hate)", family: ["misogyny", "misanthropy", "misogamist"] },
      root: { part: "anthrope", meaning: "human being", origin: "Greek anthrōpos (human)", family: ["anthropology", "philanthropy", "anthropomorphic"] },
      suffix: null,
      literal_meaning: "one who hates humans",
      etymology_story: "From Greek misanthrōpos — hating humanity, combining misein (to hate) and anthrōpos (human being). The word appears in Plato and gave Molière the title for his 1666 comedy about a man who despises the flattery and fakeness of society.",
      memory_hook: "MISANTHROPE: they MISs the point of other ANTHRO-POles (humans) — humanity is basically one long disappointment to them.",
    },
    word_family: [
      { word: "misanthrope", type: "noun", meaning: "a person who dislikes and distrusts other people" },
      { word: "misanthropic", type: "adj", meaning: "having or showing a dislike of other people" },
      { word: "misanthropy", type: "noun", meaning: "a general dislike and distrust of humanity" },
      { word: "philanthropist", type: "noun", meaning: "a person who seeks to promote human welfare" },
    ],
  },

  "Mitigate": {
    word_breakdown: {
      prefix: null,
      root: { part: "mitig", meaning: "mild, gentle, soft", origin: "Latin mitis (mild, soft) + agere (to do, to drive)", family: ["mitigate", "mitigation", "mild"] },
      suffix: { part: "-ate", meaning: "to cause, to make", origin: "Latin -atus", family: ["alleviate", "moderate", "ameliorate"] },
      literal_meaning: "to make mild; to drive toward gentleness",
      etymology_story: "From Latin mitigare — to make soft or mild, from mitis (mild, gentle) and agere (to do). To mitigate is to take something harsh and drive it toward gentleness — not removing the problem but softening its edges.",
      memory_hook: "MITIGATE: MITI (mild) + GATE — you open a gate that lets the harsh stuff through but SOFTER, like a filter turning a storm into a drizzle.",
    },
    word_family: [
      { word: "mitigate", type: "verb", meaning: "to make a harmful situation less severe or intense" },
      { word: "mitigation", type: "noun", meaning: "the action of reducing the severity or impact of something" },
      { word: "mitigating", type: "adj", meaning: "lessening the gravity of an offense or situation" },
    ],
  },

  "Mollify": {
    word_breakdown: {
      prefix: null,
      root: { part: "molli", meaning: "soft", origin: "Latin mollis (soft)", family: ["mollify", "emollient", "mollusk"] },
      suffix: { part: "-fy", meaning: "to make; to cause to become", origin: "Latin -ficare (from facere, to make)", family: ["pacify", "gratify", "clarify"] },
      literal_meaning: "to make soft",
      etymology_story: "From Latin mollificare — to make soft or tender, from mollis (soft) and facere (to make). To mollify someone is to soften their hard edges of anger — turning them from rigid and furious to pliant and calm.",
      memory_hook: "MOLLIFY: MOLLI-fy — make them MELLOW. Turn the hot, sharp anger into something soft as dough with the right words (or pizza).",
    },
    word_family: [
      { word: "mollify", type: "verb", meaning: "to soothe or calm someone who is angry or anxious" },
      { word: "mollification", type: "noun", meaning: "the act of calming or appeasing someone" },
      { word: "emollient", type: "adj", meaning: "softening or soothing" },
      { word: "emollient", type: "noun", meaning: "a substance that softens skin" },
    ],
  },

  "Morose": {
    word_breakdown: {
      prefix: null,
      root: { part: "morose", meaning: "gloomy, fretful", origin: "Latin morosus (peevish, fussy, from mos/moris — habit, custom)", family: ["morose", "morosity"] },
      suffix: null,
      literal_meaning: "set in one's ways (of gloom); habitually fretful",
      etymology_story: "From Latin morosus — peevish, self-willed, from mos (habit, custom). A morose person is one whose habits of mood have settled into persistent darkness and irritability — gloom has become their custom.",
      memory_hook: "MOROSE: MORE of the SAME dark mood, ROSE never — they're stuck in a grey routine of brooding that won't brighten.",
    },
    word_family: [
      { word: "morose", type: "adj", meaning: "sullen, gloomy, and ill-tempered" },
      { word: "morosely", type: "adv", meaning: "in a gloomy, sullen manner" },
      { word: "moroseness", type: "noun", meaning: "the quality of being sullen and gloomy" },
    ],
  },

  "Mundane": {
    word_breakdown: {
      prefix: null,
      root: { part: "mundan", meaning: "of the world", origin: "Latin mundus (world)", family: ["mundane", "monde", "demimonde"] },
      suffix: { part: "-e", meaning: "adjective marker", origin: "Latin", family: ["humane", "profane", "urbane"] },
      literal_meaning: "of or belonging to the world",
      etymology_story: "From Latin mundanus — of the world, from mundus (the world). Medieval theologians used it to mean 'of this world' (as opposed to divine/heavenly). Over time, 'this world' started feeling very ordinary by comparison to the transcendent.",
      memory_hook: "MUNDANE: MONDE is French for 'world' — mundane things are so OF THIS WORLD that they've lost any trace of magic or wonder.",
    },
    word_family: [
      { word: "mundane", type: "adj", meaning: "lacking interest or distinction; routine and ordinary" },
      { word: "mundanely", type: "adv", meaning: "in an ordinary, unexciting manner" },
      { word: "mundaneness", type: "noun", meaning: "the quality of being ordinary and routine" },
    ],
  },

  "Negate": {
    word_breakdown: {
      prefix: { part: "ne-", meaning: "not", origin: "Latin ne (not)", family: ["negative", "neglect", "nefarious"] },
      root: { part: "gate", meaning: "to act, to drive", origin: "Latin agere / actum", family: ["agent", "agenda", "navigate"] },
      suffix: { part: "-ate", meaning: "to cause, to make", origin: "Latin -atus", family: ["activate", "mitigate", "operate"] },
      literal_meaning: "to not-act; to make as if not done",
      etymology_story: "From Latin negare — to say no, to deny, from ne- (not) and agere (to drive, to act). To negate is to drive something into the 'not' — to cancel its existence or effect as thoroughly as if it had never happened.",
      memory_hook: "NEGATE: you GATE off the action with a big NOT sign — your salad GATES off your pizza? Nope, the pizza NEGATES the salad entirely.",
    },
    word_family: [
      { word: "negate", type: "verb", meaning: "to make something ineffective or invalid; to nullify" },
      { word: "negation", type: "noun", meaning: "the action of denying or making something null" },
      { word: "negative", type: "adj", meaning: "expressing or containing denial or refusal" },
      { word: "negative", type: "noun", meaning: "a word or statement that denies or refuses" },
    ],
  },

  "Neophyte": {
    word_breakdown: {
      prefix: { part: "neo-", meaning: "new", origin: "Greek neos (new, young)", family: ["neonatal", "neoclassical", "neologism"] },
      root: { part: "phyte", meaning: "plant, one that grows", origin: "Greek phyton (plant), from phyein (to grow)", family: ["phytoplankton", "neophyte", "epiphyte"] },
      suffix: null,
      literal_meaning: "a newly planted one; a new growth",
      etymology_story: "From Greek neophutos — newly planted, from neos (new) and phyton (plant). Early Christians used it for the newly baptized — a fresh spiritual seedling. Today it means anyone newly planted in a field of learning.",
      memory_hook: "NEOPHYTE: a NEO (new) PHYTE (plant) — a tiny seedling just pushing through the soil, barely knowing which way is up.",
    },
    word_family: [
      { word: "neophyte", type: "noun", meaning: "a person new to a subject or activity; a beginner" },
      { word: "neophytic", type: "adj", meaning: "relating to or characteristic of a beginner" },
      { word: "novice", type: "noun", meaning: "a person new to and inexperienced in a job or situation" },
    ],
  },

  "Obdurate": {
    word_breakdown: {
      prefix: { part: "ob-", meaning: "against, toward", origin: "Latin ob (against, in the way)", family: ["obstruct", "obstinate", "object"] },
      root: { part: "dur", meaning: "hard", origin: "Latin durus (hard)", family: ["durable", "endure", "duration", "indurate"] },
      suffix: { part: "-ate", meaning: "having the character of", origin: "Latin -atus", family: ["moderate", "desolate", "passionate"] },
      literal_meaning: "hardened against; hardened through and through",
      etymology_story: "From Latin obduratus (past participle of obdurare — to harden against), from ob- (against) and durare (to harden). To be obdurate is to have hardened yourself against all persuasion — your heart has become stone.",
      memory_hook: "OBDURATE: OB-DUR-ATE — they've got DURability of STONE. You can argue, beg, or reason, but that wall isn't budging.",
    },
    word_family: [
      { word: "obdurate", type: "adj", meaning: "stubbornly refusing to change despite good arguments" },
      { word: "obdurately", type: "adv", meaning: "in a stubbornly unyielding manner" },
      { word: "obduracy", type: "noun", meaning: "the quality of being stubbornly unyielding" },
      { word: "endure", type: "verb", meaning: "to suffer something painful for a long time; to last" },
    ],
  },

  "Obsequious": {
    word_breakdown: {
      prefix: { part: "ob-", meaning: "toward, in the direction of", origin: "Latin ob", family: ["obey", "observe", "obtain"] },
      root: { part: "sequ", meaning: "to follow", origin: "Latin sequi (to follow)", family: ["sequence", "sequel", "consequent"] },
      suffix: { part: "-ious", meaning: "having the quality of", origin: "Latin -iosus", family: ["precious", "gracious", "suspicious"] },
      literal_meaning: "following toward (someone) in a compliant way",
      etymology_story: "From Latin obsequiosus — compliant, yielding, from obsequi (to comply with, to follow the wishes of), from ob- (toward) and sequi (to follow). Originally a neutral word for compliance; it acquired its negative, sycophantic flavor over time.",
      memory_hook: "OBSEQUIOUS: they FOLLOW (sequ) every whim, nodding at every word — they're basically your shadow with a smile nailed to its face.",
    },
    word_family: [
      { word: "obsequious", type: "adj", meaning: "excessively eager to serve or please; fawning" },
      { word: "obsequiously", type: "adv", meaning: "in a fawning, sycophantic manner" },
      { word: "obsequiousness", type: "noun", meaning: "the quality of being excessively compliant or flattering" },
      { word: "sequel", type: "noun", meaning: "something that follows; a continuation" },
    ],
  },

  "Obstinate": {
    word_breakdown: {
      prefix: { part: "ob-", meaning: "against", origin: "Latin ob", family: ["obstruct", "obstacle", "object"] },
      root: { part: "stin/stan", meaning: "to stand", origin: "Latin stare / obstinare (to stand firmly against)", family: ["stance", "substance", "constant"] },
      suffix: { part: "-ate", meaning: "having the quality of", origin: "Latin -atus", family: ["desolate", "temperate", "moderate"] },
      literal_meaning: "standing firmly against; planted in opposition",
      etymology_story: "From Latin obstinatus (past participle of obstinare — to stand firm against), from ob- (against) and stare (to stand). An obstinate person has planted their feet and refuses to be moved — they are a standing wall against change.",
      memory_hook: "OBSTINATE: they STAND (STIN) against everything (OB-) like a mule who discovered its own opinion and decided to keep it forever.",
    },
    word_family: [
      { word: "obstinate", type: "adj", meaning: "stubbornly adhering to one's opinion despite persuasion" },
      { word: "obstinately", type: "adv", meaning: "in a stubbornly determined manner" },
      { word: "obstinacy", type: "noun", meaning: "the quality of being stubbornly unyielding" },
      { word: "obstacle", type: "noun", meaning: "a thing that blocks one's way or prevents progress" },
    ],
  },

  "Obtuse": {
    word_breakdown: {
      prefix: { part: "ob-", meaning: "against, over", origin: "Latin ob", family: ["object", "obstruct", "obtuse"] },
      root: { part: "tus", meaning: "beaten, blunted", origin: "Latin tundere / tusum (to beat, to blunt)", family: ["contuse", "obtuse", "obtrude"] },
      suffix: { part: "-e", meaning: "adjective marker", origin: "Latin", family: ["acute", "astute", "minute"] },
      literal_meaning: "beaten against; blunted",
      etymology_story: "From Latin obtusus — blunted, dull, past participle of obtundere (to blunt or beat down), from ob- (against) and tundere (to beat). A blunted blade can't cut through material; an obtuse person can't cut through to understanding.",
      memory_hook: "OBTUSE: in geometry, an OBTUSE angle is wider and duller than a right angle — and an obtuse person is mentally blunted, too wide to fit the sharp point of the obvious.",
    },
    word_family: [
      { word: "obtuse", type: "adj", meaning: "annoyingly slow to understand; blunt-witted" },
      { word: "obtusely", type: "adv", meaning: "in a slow-witted or uncomprehending manner" },
      { word: "obtuseness", type: "noun", meaning: "the quality of being slow to understand" },
      { word: "acute", type: "adj", meaning: "sharp; having keen insight" },
    ],
  },
};

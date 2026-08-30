// NLP Knowledge Base for AI-to-Human Transformation

export const AI_CLICHES = [
  { pattern: /\bdelve(?:s|d)? into\b/gi, replacement: "examine", alternatives: ["explore", "investigate", "look closely at", "analyze"] },
  { pattern: /\ba testament to\b/gi, replacement: "clear evidence of", alternatives: ["proof of", "a direct reflection of", "demonstrates"] },
  { pattern: /\bin today's (?:fast-paced|ever-evolving|digital|modern) world\b/gi, replacement: "currently", alternatives: ["in modern practice", "today", "in contemporary settings", "at present"] },
  { pattern: /\bplays a (?:crucial|vital|pivotal|key|significant) role in\b/gi, replacement: "directly influences", alternatives: ["is central to", "shapes", "drives", "anchors"] },
  { pattern: /\b(is|are) crucial for\b/gi, replacement: "essential to", alternatives: ["vital for", "fundamental to", "underpins"] },
  { pattern: /\bit is important to (?:note|remember|consider|understand) that\b/gi, replacement: "notably,", alternatives: ["significantly,", "in particular,", "crucially,"] },
  { pattern: /\bseamlessly integrate(?:s|d)?\b/gi, replacement: "works directly with", alternatives: ["connects smoothly to", "combines with", "integrates with"] },
  { pattern: /\bfosters an environment of\b/gi, replacement: "encourages", alternatives: ["supports", "cultivates", "builds"] },
  { pattern: /\bharness(?:ing|es)? the power of\b/gi, replacement: "utilizing", alternatives: ["leveraging", "applying", "deploying"] },
  { pattern: /\ba multifaceted approach\b/gi, replacement: "a comprehensive strategy", alternatives: ["multiple complementary methods", "a structured approach"] },
  { pattern: /\bparadigm shift\b/gi, replacement: "fundamental change", alternatives: ["major transition", "structural shift"] },
  { pattern: /\btapestry of\b/gi, replacement: "collection of", alternatives: ["network of", "array of", "interconnected web of"] },
  { pattern: /\bbeacon of\b/gi, replacement: "model for", alternatives: ["standard for", "leading example of"] },
  { pattern: /\bin conclusion,?\b/gi, replacement: "ultimately,", alternatives: ["in summary,", "all things considered,", "taken together,"] },
  { pattern: /\bmoreover,?\b/gi, replacement: "furthermore,", alternatives: ["in addition,", "equally important,", "alongside this,"] },
  { pattern: /\butilize(?:s|d|ing)?\b/gi, replacement: "use", alternatives: ["apply", "employ", "adopt"] },
  { pattern: /\bembark on a journey\b/gi, replacement: "begin", alternatives: ["start", "initiate", "undertake"] },
  { pattern: /\bgame-changer\b/gi, replacement: "significant breakthrough", alternatives: ["major advantage", "transformative factor"] },
  { pattern: /\bunlock(?:s|ing)? the potential of\b/gi, replacement: "enabling", alternatives: ["maximizing", "expanding the capacity of"] },
  { pattern: /\bpush the boundaries\b/gi, replacement: "extend capabilities", alternatives: ["advance the field", "innovate beyond standard practices"] },
  { pattern: /\bshed light on\b/gi, replacement: "clarify", alternatives: ["explain", "reveal", "highlight"] },
  { pattern: /\bat the forefront of\b/gi, replacement: "leading", alternatives: ["pioneering", "driving progress in"] },
  { pattern: /\bplethora of\b/gi, replacement: "wide range of", alternatives: ["numerous", "substantial variety of"] },
  { pattern: /\bin order to\b/gi, replacement: "to", alternatives: ["aiming to", "so as to"] },
  { pattern: /\bdue to the fact that\b/gi, replacement: "because", alternatives: ["given that", "since", "as"] },
  { pattern: /\ba plethora of\b/gi, replacement: "numerous", alternatives: ["various", "an array of"] },
  { pattern: /\bit goes without saying that\b/gi, replacement: "naturally,", alternatives: ["evidently,", "as expected,"] },
  { pattern: /\bstand out as\b/gi, replacement: "distinguish themselves as", alternatives: ["remain", "function as", "rank among"] },
  { pattern: /\bvital component\b/gi, replacement: "key element", alternatives: ["core factor", "necessary part"] },
  { pattern: /\bcomprehensive overview\b/gi, replacement: "thorough summary", alternatives: ["detailed breakdown", "structured review"] }
];

export const REASONING_CONNECTORS = {
  causal: [
    "Consequently,",
    "As a direct result,",
    "Therefore,",
    "Given this dynamic,",
    "Because of this,",
    "This outcome stems from"
  ],
  contrastive: [
    "In contrast,",
    "On the other hand,",
    "Conversely,",
    "However, in practice,",
    "While this holds true,",
    "Yet, looking deeper,"
  ],
  corroborative: [
    "Furthermore,",
    "Equally noteworthy,",
    "Building upon this,",
    "Along similar lines,",
    "Specifically,",
    "In tangible terms,"
  ],
  sequential: [
    "Following this principle,",
    "Subsequently,",
    "From there,",
    "In sequence,"
  ]
};

export const PERSPECTIVE_MARKERS = {
  academic: [
    "Our evaluation reveals that",
    "Empirical observations indicate that",
    "This suggests that",
    "The data strongly substantiates that",
    "A closer methodological review shows that",
    "As documented in foundational literature,"
  ],
  investigative: [
    "A closer inspection indicates that",
    "Examining the underlying factors shows that",
    "Critical analysis underscores that",
    "When scrutinizing the specifics,",
    "What becomes immediately apparent is that",
    "Practical assessment demonstrates that"
  ],
  executive: [
    "In operational practice,",
    "From a strategic vantage point,",
    "The key takeaway remains that",
    "Direct field results confirm that",
    "Looking at bottom-line impacts,"
  ],
  narrative: [
    "When we examine this up close,",
    "In everyday terms,",
    "It quickly becomes evident that",
    "Reflecting on practical experiences,",
    "The reality on the ground is that"
  ]
};

export const SYNONYM_MAP = {
  "useful": ["valuable", "advantageous", "practical", "beneficial", "functional"],
  "beautiful": ["visually striking", "aesthetically captivating", "distinctive", "appealing", "picturesque"],
  "important": ["pivotal", "consequential", "vital", "foundational", "substantive"],
  "shows": ["demonstrates", "reveals", "illustrates", "evidences", "indicates"],
  "helps": ["assists", "facilitates", "enables", "supports", "bolsters"],
  "good": ["effective", "favorable", "sound", "robust", "beneficial"],
  "bad": ["adverse", "detrimental", "problematic", "counterproductive"],
  "big": ["substantial", "considerable", "extensive", "pronounced"],
  "small": ["modest", "marginal", "subtle", "compact"],
  "make": ["produce", "generate", "establish", "develop", "construct"],
  "use": ["deploy", "apply", "utilize", "harness", "leverage"],
  "many": ["numerous", "multiple", "several", "a considerable number of"],
  "provide": ["deliver", "supply", "furnish", "yield", "offer"],
  "cultivated": ["grown", "farmed", "harvested", "propagated", "nurtured"],
  "seeds": ["kernels", "grains", "botanical seeds"],
  "oil": ["plant extracts", "essential oils", "refined oils"],
  "impact": ["influence", "ramification", "consequence", "footprint"],
  "method": ["framework", "technique", "approach", "procedure"],
  "problem": ["hurdle", "bottleneck", "challenge", "complication"],
  "solution": ["remedy", "countermeasure", "corrective strategy", "resolution"],
  "increase": ["expand", "amplify", "elevate", "escalate", "scale up"],
  "decrease": ["diminish", "curtail", "reduce", "contract", "mitigate"]
};

export const PROTECTED_TECHNICAL_REGEX = [
  /\b[A-Z0-9_-]{3,}\b/, // Acronyms like DNA, CRISPR, GPU, REST, JSON, GPT-4
  /\b\d+(?:\.\d+)?(?:\%|px|rem|em|ms|s|kg|g|mg|ml|l|km|m|cm|mm|GHz|MHz|KB|MB|GB|TB)\b/i, // Quantities
  /\b(?:https?:\/\/[^\s]+)\b/i, // URLs
  /\b(?:[a-zA-Z0-9_\-\.]+@[a-zA-Z0-9_\-\.]+\.[a-zA-Z]{2,5})\b/, // Emails
  /\b(?:algorithm|neural network|backpropagation|photosynthesis|mitochondria|solubility|thermodynamics|hegemony|stochastic|eigenvector|heuristic|quantum|blockchain|asynchronous)\b/gi
];

export const SAMPLE_PRESETS = [
  {
    id: "sunflower",
    title: "Botanical Utility (Prompt Example)",
    category: "Nature & Biology",
    aiText: "Sunflowers are widely cultivated because they are useful. They provide oil and seeds. They are also beautiful.",
    expectedSummary: "Agricultural and aesthetic dual-value recontextualization"
  },
  {
    id: "ai_ethics",
    title: "AI Ethics & Automation",
    category: "Technology",
    aiText: "In today's fast-paced digital world, artificial intelligence plays a crucial role in modern society. It is important to remember that AI systems delve into vast datasets to unlock the potential of automation. Furthermore, seamless integration is a testament to its multifaceted power.",
    expectedSummary: "Removes standard AI tropes and grounds automation in practical engineering realities"
  },
  {
    id: "climate_energy",
    title: "Renewable Energy Transition",
    category: "Environmental Science",
    aiText: "Solar panels are very good for the environment. They harness the power of the sun to produce clean energy. Many countries utilize solar energy to decrease pollution. In conclusion, solar energy is a game-changer.",
    expectedSummary: "Transforms generic sustainability talking points into analytical renewable infrastructure prose"
  },
  {
    id: "neuroscience",
    title: "Memory & Cognitive Rest",
    category: "Medical & Health",
    aiText: "Sleep is important for human brain function. During sleep, the brain consolidates memories and clears toxins. Lack of sleep causes big health problems. Therefore, getting good rest plays a vital role in longevity.",
    expectedSummary: "Injects clinical nuance, varied syntax, and authoritative perspective"
  }
];

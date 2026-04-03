import type { ConceptResult, GenerateConceptInput, ToneOption } from "@/types/concept";

type TonePreset = {
  suffixes: string[];
  taglineStyle: string;
  adjectives: string[];
  audienceHint: string;
  cta: string;
};

const TONE_PRESETS: Record<ToneOption, TonePreset> = {
  Bold: {
    suffixes: ["Forge", "Strike", "Launch", "Drive"],
    taglineStyle: "Move first with",
    adjectives: ["decisive", "high-conviction", "market-shaping"],
    audienceHint: "fast-moving founders and operators",
    cta: "Launch the concept",
  },
  Minimal: {
    suffixes: ["One", "Frame", "Form", "Plain"],
    taglineStyle: "A cleaner way to",
    adjectives: ["focused", "clear", "essential"],
    audienceHint: "teams that value clarity over complexity",
    cta: "Generate the concept",
  },
  Luxury: {
    suffixes: ["Atelier", "Maison", "Reserve", "Studio"],
    taglineStyle: "Elevated",
    adjectives: ["refined", "high-trust", "premium"],
    audienceHint: "premium brands and design-conscious operators",
    cta: "Reveal the concept",
  },
  Playful: {
    suffixes: ["Pop", "Spark", "Loop", "Bloom"],
    taglineStyle: "A brighter way to",
    adjectives: ["friendly", "fresh", "delightful"],
    audienceHint: "creative teams building memorable digital products",
    cta: "Make it real",
  },
  Techy: {
    suffixes: ["Stack", "Flow", "Grid", "Pilot"],
    taglineStyle: "Infrastructure for",
    adjectives: ["intelligent", "scalable", "modern"],
    audienceHint: "startup teams shipping software fast",
    cta: "Generate concept",
  },
};

function pickKeyword(idea: string) {
  const cleaned = idea
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 3);

  const stopwords = new Set([
    "that",
    "with",
    "from",
    "into",
    "your",
    "this",
    "have",
    "helps",
    "help",
    "digital",
    "product",
    "startup",
  ]);

  return cleaned.find((word) => !stopwords.has(word)) ?? "Nova";
}

function titleCase(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function deriveProductName(idea: string, tone: ToneOption) {
  const keyword = titleCase(pickKeyword(idea));
  const preset = TONE_PRESETS[tone];
  const suffix = preset.suffixes[idea.length % preset.suffixes.length];

  return `${keyword}${suffix}`;
}

export async function generateMockConcept({
  idea,
  tone,
}: GenerateConceptInput): Promise<ConceptResult> {
  const preset = TONE_PRESETS[tone];
  const productName = deriveProductName(idea, tone);
  const subject = pickKeyword(idea);
  const adjective = preset.adjectives[idea.length % preset.adjectives.length];

  await new Promise((resolve) => setTimeout(resolve, 1500));

  return {
    product_name: productName,
    tagline: `${preset.taglineStyle} ${subject}-driven teams.`,
    value_proposition: `${productName} transforms ${idea.trim()} into a ${adjective} product narrative with clear positioning, sharper messaging, and a presentation-ready concept in minutes.`,
    target_audience: `Built for ${preset.audienceHint} who need to validate and pitch new ideas without losing momentum.`,
    core_features: [
      `AI-guided concept framing tailored to a ${tone.toLowerCase()} brand voice`,
      "Name and tagline generation aligned with market positioning",
      "Structured value proposition and audience definition",
      "Hero copy and CTA blocks ready for landing pages or decks",
    ],
    hero_headline: `${productName} gives your next idea a sharper shape.`,
    hero_subheadline: `Go from raw concept to polished positioning with ${adjective} messaging, strong product framing, and a story investors or customers can understand instantly.`,
    cta: preset.cta,
    generatedAt: new Date().toISOString(),
  };
}

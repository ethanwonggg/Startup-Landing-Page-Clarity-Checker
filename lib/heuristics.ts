import type { PageElements } from "./analyzer";

export interface AnalysisResult {
  score: number;
  headline: string;
  headlineScore: number;
  ctaScore: number;
  trustScore: number;
  issues: string[];
  suggestions: string[];
}

const CTA_KEYWORDS = [
  "get started", "start now", "start free", "start today",
  "try", "try free", "try now", "try it",
  "sign up", "sign in", "sign me up", "register", "create account",
  "get in touch", "contact us", "contact sales", "talk to us", "reach out",
  "book a demo", "request demo", "schedule demo", "watch demo", "see demo",
  "book a call", "schedule a call", "book meeting",
  "download", "install", "get the app", "get app",
  "buy now", "purchase", "order now", "add to cart", "shop now",
  "subscribe", "join", "join now", "join free", "enrol",
  "learn more", "find out more", "read more", "see how", "explore",
  "request", "apply", "claim", "redeem", "activate",
  "let's go", "get access", "unlock", "launch",
  "free", "start", "demo", "pricing", "quote",
];

const TRUST_KEYWORDS = [
  "trusted by", "used by", "loved by", "chosen by", "backed by", "built for",
  "customers", "companies", "teams", "brands", "organisations",
  "testimonial", "testimonials", "what people say", "what our customers",
  "review", "reviews", "rating", "ratings", "rated", "stars", "star rating",
  "case study", "case studies", "success story", "success stories",
  "partner", "partners", "integration", "integrations",
  "award", "awards", "featured in", "as seen in", "recognised",
  "fortune 500", "inc 5000", "y combinator", "forbes",
  "guarantee", "money back", "refund", "secure", "ssl", "encrypted",
  "iso", "soc 2", "gdpr", "hipaa", "compliant", "certified",
];

function scoreHeadline(headline: string): { score: number; issues: string[]; suggestions: string[] } {
  const issues: string[] = [];
  const suggestions: string[] = [];

  if (!headline) {
    issues.push("No H1 headline found on the page.");
    suggestions.push("Add a clear H1 headline that communicates your value proposition.");
    return { score: 0, issues, suggestions };
  }

  const wordCount = headline.split(/\s+/).filter(Boolean).length;

  if (wordCount <= 10) {
    return { score: 10, issues, suggestions };
  }

  if (wordCount <= 15) {
    issues.push(`Headline is ${wordCount} words — a touch long.`);
    suggestions.push("Trim your headline to 10 words or fewer for maximum clarity.");
    return { score: 7, issues, suggestions };
  }

  issues.push(`Headline is ${wordCount} words — too long for a landing page.`);
  suggestions.push("Shorten your headline to fewer than 10 words. Cut the filler and focus on the core benefit.");
  return { score: 4, issues, suggestions };
}

function scoreCTA(buttonTexts: string[]): { score: number; issues: string[]; suggestions: string[] } {
  const issues: string[] = [];
  const suggestions: string[] = [];

  const matches = buttonTexts.filter((text) =>
    CTA_KEYWORDS.some((kw) => text.includes(kw))
  );

  if (matches.length >= 2) {
    return { score: 10, issues, suggestions };
  }

  if (matches.length === 1) {
    issues.push("Only one CTA phrase found across buttons and links.");
    suggestions.push("Consider adding a secondary call-to-action to reinforce engagement.");
    return { score: 8, issues, suggestions };
  }

  issues.push("No clear call-to-action found in buttons or links.");
  suggestions.push(
    "Add a clear call-to-action — e.g. \"Get Started\", \"Book a Demo\", \"Get in Touch\", or \"Learn More\"."
  );
  return { score: 2, issues, suggestions };
}

function scoreTrust(bodyText: string): { score: number; issues: string[]; suggestions: string[] } {
  const issues: string[] = [];
  const suggestions: string[] = [];

  const found = TRUST_KEYWORDS.some((kw) => bodyText.includes(kw));

  if (found) {
    return { score: 8, issues, suggestions };
  }

  issues.push("No trust signals detected — no testimonials, reviews, logos, or certifications found.");
  suggestions.push(
    "Add social proof: customer testimonials, partner logos, review scores, case studies, or security badges."
  );
  return { score: 3, issues, suggestions };
}

export function analyze(elements: PageElements): AnalysisResult {
  const headlineResult = scoreHeadline(elements.headline);
  const ctaResult = scoreCTA(elements.buttonTexts);
  const trustResult = scoreTrust(elements.bodyText);

  const allIssues = [...headlineResult.issues, ...ctaResult.issues, ...trustResult.issues];
  const allSuggestions = [...headlineResult.suggestions, ...ctaResult.suggestions, ...trustResult.suggestions];

  const avgScore = Math.round(
    ((headlineResult.score + ctaResult.score + trustResult.score) / 3) * 10
  ) / 10;

  return {
    score: avgScore,
    headline: elements.headline || "No headline found",
    headlineScore: headlineResult.score,
    ctaScore: ctaResult.score,
    trustScore: trustResult.score,
    issues: allIssues,
    suggestions: allSuggestions,
  };
}

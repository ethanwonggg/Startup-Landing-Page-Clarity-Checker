"use client";

interface ScoreCardProps {
  score: number;
  headlineScore: number;
  ctaScore: number;
  trustScore: number;
}

function getScoreColor(score: number): string {
  if (score >= 8) return "#1a7a4c";
  if (score >= 5) return "#b45309";
  return "#be123c";
}

function getLabel(score: number): string {
  if (score >= 8) return "Looking good";
  if (score >= 6) return "Room to improve";
  if (score >= 4) return "Needs work";
  return "Major issues";
}

function getSummary(headline: number, cta: number, trust: number): string {
  const weak: string[] = [];
  if (headline <= 4) weak.push("headline");
  if (cta <= 4) weak.push("calls to action");
  if (trust <= 4) weak.push("trust signals");

  if (weak.length === 0) {
    if (headline === 10 && cta === 10 && trust >= 8)
      return "This page nails the fundamentals. Headline is tight, CTAs are clear, and there\u2019s social proof to back it up.";
    return "Solid foundations across the board. A few tweaks could push this higher.";
  }

  if (weak.length === 3)
    return "This page is missing the basics \u2014 no clear headline, no obvious CTA, and no social proof. Start with the headline.";

  const list = weak.join(" and ");
  return `The weakest area is ${list}. Fixing ${weak.length === 1 ? "this" : "these"} would have the biggest impact on conversions.`;
}

export default function ScoreCard({
  score,
  headlineScore,
  ctaScore,
  trustScore,
}: ScoreCardProps) {
  const color = getScoreColor(score);

  return (
    <div>
      <div className="flex items-baseline gap-1">
        <span
          className="text-7xl font-bold tracking-tight"
          style={{
            color,
            fontFamily: "'JetBrains Mono', monospace",
            lineHeight: 1,
          }}
        >
          {score}
        </span>
        <span className="text-2xl text-stone-400 font-light">/10</span>
        <span
          className="ml-4 text-sm font-medium px-2.5 py-1 rounded-full"
          style={{
            color,
            backgroundColor: `${color}12`,
            border: `1px solid ${color}30`,
          }}
        >
          {getLabel(score)}
        </span>
      </div>
      <p className="mt-3 text-[14px] text-stone-500 leading-relaxed max-w-lg">
        {getSummary(headlineScore, ctaScore, trustScore)}
      </p>
    </div>
  );
}

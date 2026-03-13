"use client";

interface AnalysisSectionProps {
  title: string;
  description: string;
  score: number;
  maxScore?: number;
  detail?: string;
  items?: string[];
}

function getColor(score: number, max: number) {
  const pct = score / max;
  if (pct >= 0.8) return { bar: "#1a7a4c", bg: "#dcfce7" };
  if (pct >= 0.5) return { bar: "#b45309", bg: "#fef3c7" };
  return { bar: "#be123c", bg: "#ffe4e6" };
}

export default function AnalysisSection({
  title,
  description,
  score,
  maxScore = 10,
  detail,
  items,
}: AnalysisSectionProps) {
  const pct = Math.round((score / maxScore) * 100);
  const { bar, bg } = getColor(score, maxScore);

  return (
    <div className="py-5">
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-[15px] font-medium text-stone-800">{title}</h3>
        <span
          className="text-sm font-mono font-medium"
          style={{ color: bar }}
        >
          {score}/{maxScore}
        </span>
      </div>

      <p className="text-[13px] text-stone-400 mb-2.5">{description}</p>

      <div
        className="w-full h-1.5 rounded-full mb-3"
        style={{ backgroundColor: bg }}
      >
        <div
          className="h-1.5 rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: bar }}
        />
      </div>

      {detail && (
        <p className="text-[14px] text-stone-500 leading-relaxed">{detail}</p>
      )}

      {items && items.length > 0 && (
        <ul className="mt-2 space-y-1.5">
          {items.map((item, i) => (
            <li
              key={i}
              className="text-[14px] text-stone-600 leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-1.5 before:h-1.5 before:rounded-full before:bg-stone-300"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

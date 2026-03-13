"use client";

import { useState } from "react";
import ScoreCard from "@/components/ScoreCard";
import AnalysisSection from "@/components/AnalysisSection";

interface AnalysisResult {
  score: number;
  headline: string;
  headlineScore: number;
  ctaScore: number;
  trustScore: number;
  issues: string[];
  suggestions: string[];
}

const EXAMPLES = ["stripe.com", "linear.app", "vercel.com"];

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [analysedUrl, setAnalysedUrl] = useState("");
  const [methodOpen, setMethodOpen] = useState(false);

  async function handleAnalyse() {
    const trimmed = url.trim();
    if (!trimmed) return;

    setLoading(true);
    setError(null);
    setResult(null);
    setAnalysedUrl(trimmed);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: trimmed }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      setResult(data as AnalysisResult);
    } catch {
      setError("Couldn\u2019t reach the server. Is it running?");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex flex-col">
      <nav className="border-b border-stone-200">
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-[15px] font-semibold text-stone-900 tracking-tight">
            clarity checker
          </span>
          <span className="text-xs text-stone-400">v1.0</span>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-6 w-full flex-1">
        <section className="pt-14 pb-8">
          <h1 className="text-[28px] sm:text-[34px] font-bold text-stone-900 leading-tight tracking-tight">
            Check your landing page
            <br />
            <span className="text-stone-400">before your visitors do.</span>
          </h1>
          <p className="mt-3 text-[15px] text-stone-500 max-w-md leading-relaxed">
            Paste any URL below. We&apos;ll analyse the headline, calls to
            action, and trust signals, then tell you what&apos;s working and
            what isn&apos;t.
          </p>
        </section>

        <div className="flex gap-2">
          <div className="flex-1 relative">
            <input
              type="url"
              placeholder="https://yoursite.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAnalyse()}
              className="w-full border border-stone-300 rounded-lg px-4 py-2.5 text-[15px] text-stone-900 placeholder:text-stone-350 bg-white focus:border-stone-500 focus:ring-1 focus:ring-stone-200 transition-colors"
            />
          </div>
          <button
            onClick={handleAnalyse}
            disabled={loading || !url.trim()}
            className="rounded-lg bg-stone-900 hover:bg-stone-800 disabled:bg-stone-300 disabled:cursor-not-allowed px-5 py-2.5 text-[14px] font-medium text-white transition-colors shrink-0"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg
                  className="animate-spin h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Analysing
              </span>
            ) : (
              "Analyse"
            )}
          </button>
        </div>

        <div className="mt-2.5 flex items-center gap-1.5 text-[13px]">
          <span className="text-stone-400">or try</span>
          {EXAMPLES.map((ex, i) => (
            <span key={ex} className="flex items-center">
              {i > 0 && <span className="text-stone-300 mr-1.5">/</span>}
              <button
                onClick={() => setUrl(`https://${ex}`)}
                className="text-stone-500 hover:text-stone-900 transition-colors"
              >
                {ex}
              </button>
            </span>
          ))}
        </div>

        {error && (
          <div className="mt-8 border border-red-200 bg-red-50 rounded-lg px-4 py-3 text-[14px] text-red-700">
            {error}
          </div>
        )}

        {result && (
          <section className="mt-12 mb-16">
            <div className="mb-6">
              <p className="text-[13px] text-stone-400">
                Results for{" "}
                <span className="text-stone-600 font-medium">
                  {analysedUrl.replace(/^https?:\/\//, "")}
                </span>
              </p>
            </div>

            <div className="pb-8 border-b border-stone-200">
              <ScoreCard
                score={result.score}
                headlineScore={result.headlineScore}
                ctaScore={result.ctaScore}
                trustScore={result.trustScore}
              />
            </div>

            <div className="divide-y divide-stone-150">
              <AnalysisSection
                title="Headline clarity"
                description="Checks for a concise H1. Visitors decide to stay or leave in seconds, so shorter headlines (under 10 words) that communicate the core benefit score highest."
                score={result.headlineScore}
                detail={
                  result.headline !== "No headline found"
                    ? `"${result.headline}"`
                    : "No H1 tag found \u2014 visitors won\u2019t immediately understand what you do."
                }
              />

              <AnalysisSection
                title="Calls to action"
                description="Scans buttons and links for action-oriented language like \u201CGet Started\u201D, \u201CBook a Demo\u201D, or \u201CGet in Touch\u201D. Pages with multiple clear CTAs score highest."
                score={result.ctaScore}
                detail={
                  result.ctaScore >= 8
                    ? "Found clear action-oriented language in your buttons and links."
                    : result.ctaScore >= 5
                      ? "Some CTA language detected, but it could be stronger."
                      : "No clear CTA phrases found in buttons or links."
                }
              />

              <AnalysisSection
                title="Trust signals"
                description="Looks for social proof \u2014 testimonials, customer counts, partner logos, reviews, certifications, or \u201CTrusted by\u201D language. These help visitors feel confident about your product."
                score={result.trustScore}
                detail={
                  result.trustScore >= 6
                    ? "Found social proof elements like testimonials or customer mentions."
                    : "No testimonials, reviews, or customer references detected."
                }
              />
            </div>

            {(result.issues.length > 0 || result.suggestions.length > 0) && (
              <div className="mt-8 border border-stone-200 rounded-lg overflow-hidden">
                {result.issues.length > 0 && (
                  <div className="px-5 py-4 bg-stone-50">
                    <h3 className="text-[14px] font-medium text-stone-700 mb-2">
                      Issues
                    </h3>
                    <ul className="space-y-1">
                      {result.issues.map((issue, i) => (
                        <li
                          key={i}
                          className="text-[14px] text-stone-600 leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-1.5 before:h-1.5 before:rounded-full before:bg-red-300"
                        >
                          {issue}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {result.suggestions.length > 0 && (
                  <div
                    className={`px-5 py-4 ${result.issues.length > 0 ? "border-t border-stone-200" : "bg-stone-50"}`}
                  >
                    <h3 className="text-[14px] font-medium text-stone-700 mb-2">
                      What to fix
                    </h3>
                    <ul className="space-y-1">
                      {result.suggestions.map((s, i) => (
                        <li
                          key={i}
                          className="text-[14px] text-stone-600 leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-1.5 before:h-1.5 before:rounded-full before:bg-stone-400"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Methodology */}
            <div className="mt-10 pt-6 border-t border-stone-200">
              <button
                onClick={() => setMethodOpen(!methodOpen)}
                className="flex items-center gap-2 text-[13px] text-stone-400 hover:text-stone-600 transition-colors"
              >
                <svg
                  className={`w-3 h-3 transition-transform ${methodOpen ? "rotate-90" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
                How scoring works
              </button>
              {methodOpen && (
                <div className="mt-4 space-y-3 text-[13px] text-stone-500 leading-relaxed max-w-lg">
                  <p>
                    The score is an average of three heuristic checks, each rated
                    out of 10. It&apos;s intentionally simple — the goal is to
                    catch the most common landing page mistakes, not replace a
                    full UX audit.
                  </p>
                  <p>
                    <span className="text-stone-700 font-medium">Headline</span>{" "}
                    is scored on word count. Under 10 words gets a 10, under 15
                    gets a 7, anything longer gets a 4. No H1 at all is a 0.
                  </p>
                  <p>
                    <span className="text-stone-700 font-medium">CTAs</span> are
                    scored by scanning button and link text for ~40 common
                    action phrases. Two or more matches is a 10, one match is an
                    8, no matches is a 2.
                  </p>
                  <p>
                    <span className="text-stone-700 font-medium">
                      Trust signals
                    </span>{" "}
                    are scored by searching the page body for ~40 social proof
                    keywords — testimonials, reviews, partner mentions,
                    certifications, press references. Present scores an 8, absent
                    scores a 3.
                  </p>
                </div>
              )}
            </div>
          </section>
        )}
      </div>

      <footer className="border-t border-stone-200 mt-auto">
        <div className="max-w-2xl mx-auto px-6 py-4 text-[12px] text-stone-400">
          Nothing is stored. Runs entirely on your machine.
        </div>
      </footer>
    </main>
  );
}

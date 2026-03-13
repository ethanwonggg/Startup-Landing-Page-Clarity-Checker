# Clarity Checker

A lightweight tool that analyses startup landing pages and scores them on clarity. Paste a URL, get a breakdown of what's working and what needs fixing — headline, calls to action, and trust signals.

I built this because I kept seeing early-stage startups launch pages that buried their value proposition, had no clear CTA, or lacked any form of social proof. Those are fixable problems, but founders often don't notice them because they're too close to their own product. This tool gives them a quick, opinionated second opinion.

## How it works

The app fetches the raw HTML of any landing page and runs it through three heuristic checks:

**Headline clarity** — Looks at the H1 tag. Landing pages live or die by their headline. Research consistently shows visitors decide whether to stay within a few seconds, so a concise headline (under 10 words) that communicates the core benefit scores highest. No H1 at all is an automatic zero.

**Call-to-action strength** — Scans every button and link for action-oriented language ("Get Started", "Book a Demo", "Get in Touch", etc.). A page with multiple clear CTAs scores a 10. No recognisable CTA language drops it to a 2. The keyword list covers ~40 common phrases across contact, demo, purchase, download, and engagement categories.

**Trust signals** — Searches the full page text for social proof: testimonials, customer counts, partner logos, review scores, certifications (SOC 2, GDPR), press mentions, case studies. Pages that include at least one of these score an 8. Pages with none score a 3.

The final score is the average of all three, out of 10.

## Design decisions

- **Light theme with warm neutrals** — Most dev tools default to dark mode. I went with a light stone palette to feel more approachable, since the target user is a founder or marketer, not necessarily a developer.
- **Left-aligned layout** — Centred hero sections feel generic. Left alignment creates a natural reading flow and feels more like a tool than a marketing page.
- **No accounts, no API keys** — The whole thing runs locally. No data leaves the machine. This removes friction and makes it easy to demo.
- **Explanations under each metric** — Scores without context aren't useful. Each section explains what's being measured and why it matters, so the user learns something even if their page scores well.
- **Broad keyword matching** — Early versions only matched a handful of CTA phrases and missed things like "Get in Touch" or "Book a Call". I expanded both keyword lists to cover real-world variation across different industries and page styles.

## Running it

```
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). Paste a URL. Click Analyse.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Cheerio for HTML parsing
- No external APIs, no database, no auth

import * as cheerio from "cheerio";

export interface PageElements {
  headline: string;
  subheadings: string[];
  buttonTexts: string[];
  bodyText: string;
}

export async function fetchAndParse(url: string): Promise<PageElements> {
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Accept: "text/html,application/xhtml+xml",
    },
    signal: AbortSignal.timeout(15_000),
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch URL (HTTP ${res.status})`);
  }

  const html = await res.text();
  const $ = cheerio.load(html);

  const headline = $("h1").first().text().trim() || "";

  const subheadings: string[] = [];
  $("h2").each((_i, el) => {
    const text = $(el).text().trim();
    if (text) subheadings.push(text);
  });

  const buttonTexts: string[] = [];
  $("button, a[href]").each((_i, el) => {
    const text = $(el).text().trim().toLowerCase();
    if (text && text.length < 80) {
      buttonTexts.push(text);
    }
  });

  const bodyText = $("body").text().toLowerCase();

  return { headline, subheadings, buttonTexts, bodyText };
}

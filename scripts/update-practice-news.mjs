import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputPath = resolve(projectRoot, "public", "practice-news.json");

const practiceQueries = [
  '"corporate law" OR "commercial law" OR "company law" OR "venture capital" OR "private equity" OR "startup funding" OR "funding round" OR "corporate governance" OR "merger control" OR "M&A" OR acquisition',
  '"intellectual property" OR trademark OR "trade mark" OR patent OR copyright OR "data privacy" OR "data protection" OR DPDP OR "privacy regulation"',
  '"media law" OR "entertainment law" OR "technology law" OR "AI regulation" OR fintech OR blockchain OR arbitration OR litigation OR "dispute resolution"',
];

const practiceHeadlinePattern =
  /\b(corporate law|commercial law|company law|companies act|contract law|corporate governance|merger control|m&a|acquisition|venture capital|private equity|startup funding|funding round|investment round|term sheet|dpiit|intellectual property|trademark|trade mark|patent|copyright|brand protection|data privacy|data protection|privacy law|privacy regulation|digital personal data|dpdp|regulatory compliance|fintech|blockchain|entertainment law|media law|technology law|artificial intelligence|ai regulation|gaming law|ott regulation|arbitration|litigation|dispute resolution|legal dispute)\b/i;

function decodeXmlText(value = "") {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getTag(xml, tagName) {
  const match = xml.match(new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, "i"));
  return match?.[1] || "";
}

function parseFeed(xml) {
  const items = xml.match(/<item(?:\s[^>]*)?>[\s\S]*?<\/item>/gi) || [];
  const recentCutoff = Date.now() - 14 * 24 * 60 * 60 * 1000;
  const futureCutoff = Date.now() + 24 * 60 * 60 * 1000;

  return items
    .map((item) => {
      const title = decodeXmlText(getTag(item, "title"));
      const url = decodeXmlText(getTag(item, "link"));
      const publishedRaw = decodeXmlText(getTag(item, "pubDate"));
      const source = decodeXmlText(getTag(item, "source"));
      const description = decodeXmlText(getTag(item, "description"));
      const publishedAt = publishedRaw ? new Date(publishedRaw) : null;

      return {
        title,
        source: source || "Google News",
        url,
        publishedAt: publishedAt && !Number.isNaN(publishedAt.getTime())
          ? publishedAt.toISOString()
          : "",
        description,
      };
    })
    .filter((article) => article.title && /^https:\/\//i.test(article.url))
    .filter((article) => practiceHeadlinePattern.test(article.title))
    .filter((article) => {
      const timestamp = Date.parse(article.publishedAt);
      return timestamp >= recentCutoff && timestamp <= futureCutoff;
    })
    .slice(0, 50);
}

async function fetchPracticeFeed(query) {
  const url = new URL("https://news.google.com/rss/search");
  url.searchParams.set("q", `India AND (${query}) when:14d`);
  url.searchParams.set("hl", "en-IN");
  url.searchParams.set("gl", "IN");
  url.searchParams.set("ceid", "IN:en");

  const response = await fetch(url, {
    headers: { "User-Agent": "Anurag-Bavaria-Practice-News/1.0" },
    signal: AbortSignal.timeout(20_000),
  });

  if (!response.ok) {
    throw new Error(`Google News RSS returned HTTP ${response.status}.`);
  }

  return parseFeed(await response.text());
}

async function readPreviousFeed() {
  try {
    return await readFile(outputPath, "utf8");
  } catch {
    return null;
  }
}

try {
  const articleBatches = [];
  let successfulSearches = 0;

  for (const [index, query] of practiceQueries.entries()) {
    try {
      articleBatches.push(await fetchPracticeFeed(query));
      successfulSearches += 1;
    } catch (error) {
      console.warn(`Practice news search ${index + 1} failed: ${error.message}`);
    }

    if (index < practiceQueries.length - 1) {
      await new Promise((resolveDelay) => setTimeout(resolveDelay, 5_000));
    }
  }

  if (successfulSearches === 0) {
    throw new Error("All public news searches failed.");
  }

  const seenTitles = new Set();
  const articles = articleBatches
    .flat()
    .filter((article) => {
      const normalizedTitle = article.title
        .replace(/\s+-\s+[^-]+$/, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
      if (seenTitles.has(normalizedTitle)) return false;
      seenTitles.add(normalizedTitle);
      return true;
    })
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .slice(0, 20);

  if (articles.length === 0) {
    throw new Error("No recent practice-area headlines were found.");
  }

  const payload = { updatedAt: new Date().toISOString(), articles };
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(`Saved ${articles.length} practice-area headlines from public RSS searches.`);
} catch (error) {
  const previousFeed = await readPreviousFeed();
  if (previousFeed) {
    console.warn(`Could not refresh the news feed; keeping the previous headlines. ${error.message}`);
    process.exit(0);
  }

  console.warn(`Could not refresh the news feed. ${error.message}`);
  process.exit(0);
}

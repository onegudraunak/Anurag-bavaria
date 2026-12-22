import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";

const FEED_URL = `${import.meta.env.BASE_URL}practice-news.json`;

function normalizeSavedArticle(article) {
  return {
    title: article.title || "Untitled article",
    source: article.source || "News source",
    url: article.url || "",
    image: article.image || article.urlToImage || "",
    publishedAt: article.publishedAt || "",
    description: article.description || "",
  };
}

async function fetchSavedFeed() {
  const feedUrl = new URL(FEED_URL, window.location.href);
  feedUrl.searchParams.set("refresh", String(Date.now()));
  const response = await fetch(feedUrl, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`The saved feed returned an error (${response.status}).`);
  }

  const data = await response.json();
  return {
    articles: Array.isArray(data.articles)
      ? data.articles.filter((article) => article.title && article.url).map(normalizeSavedArticle)
      : [],
    updatedAt: data.updatedAt ? new Date(data.updatedAt) : null,
  };
}

export default function Insights() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const loadSavedNews = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const saved = await fetchSavedFeed();
      setArticles(saved.articles);
      setLastUpdated(saved.updatedAt);
    } catch {
      setError("Could not load the saved practice headlines. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshNews = useCallback(async () => {
    if (loading) return;
    setLoading(true);
    setError(null);

    try {
      const latest = await fetchSavedFeed();
      const visibleUrls = new Set(articles.map((article) => article.url));
      const newCount = latest.articles.filter((article) => !visibleUrls.has(article.url)).length;
      setArticles(latest.articles);
      setLastUpdated(latest.updatedAt);
      setError(newCount
        ? `${newCount} new practice-area headline${newCount === 1 ? "" : "s"} found.`
        : "The latest feed is up to date. No newer practice-area headlines are available yet.");
    } catch {
      setError("Could not check for new headlines. Your current headlines are still shown.");
    } finally {
      setLoading(false);
    }
  }, [articles, loading]);

  useEffect(() => {
    void loadSavedNews();
  }, [loadSavedNews]);

  return (
    <main className="page-stack insights-page">
      <section className="insights-panel">
        <div className="insights-heading">
          <div>
            <p className="section-kicker">Insights</p>
            <h1>Practice area headlines</h1>
            <p className="insights-description">
              India focused updates across corporate and commercial law, funding,
              intellectual property, privacy, media and technology, and disputes.
              {lastUpdated && (
                <> Updated {lastUpdated.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}.</>
              )}
            </p>
          </div>
          <button
            onClick={refreshNews}
            className="insights-refresh"
            disabled={loading}
          >
            {loading ? "Checking..." : "Check for updates"}
          </button>
        </div>
        {error && <div className="insights-message" role="status">{error}</div>}
        {articles.length === 0 ? (
          <div className="insights-message" aria-live="polite">
            {loading
              ? "Loading practice area headlines..."
              : "No recent matching headlines are available yet."}
          </div>
        ) : (
          <div className="insights-grid" aria-live="polite">
            {articles.map((article, index) => (
              <motion.article
                key={article.url || index}
                className="insight-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
              >
                {article.image && <img src={article.image} alt="" />}
                <div className="insight-copy">
                  <div className="insight-meta">
                    <span>{article.source || "News source"}</span>
                    <span aria-hidden="true">•</span>
                    <span>
                      {article.publishedAt
                        ? new Date(article.publishedAt).toLocaleDateString()
                        : "Latest"}
                    </span>
                  </div>
                  <h2>{article.title}</h2>
                  {article.description && <p>{article.description}</p>}
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                    className="insight-link"
                  >
                    Read full story
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

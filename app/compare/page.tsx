"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function ComparePage() {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/news?category=all&t=${Date.now()}`)
      .then(r => r.json())
      .then(d => { setArticles(d.articles || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "60px 24px" }}>
      <a href="/" style={{ color: "#22d3ee", fontSize: "14px", fontWeight: 600, textDecoration: "none" }}>← Back to home</a>
      <h1 style={{ fontSize: "40px", fontWeight: 900, letterSpacing: "-0.03em", margin: "24px 0 8px" }}>Compare</h1>
      <p style={{ color: "#a1a1aa", marginBottom: "40px" }}>Side-by-side AI chatbot comparisons</p>
      {loading ? (
        <div style={{ textAlign: "center", padding: "80px", color: "#a1a1aa" }}>🤖 Loading...</div>
      ) : articles.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px", color: "#a1a1aa" }}>No articles found.</div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
          {articles.map((article, i) => (
            <Link key={i} href={`/article?url=${encodeURIComponent(article.url)}&title=${encodeURIComponent(article.title)}&excerpt=${encodeURIComponent(article.excerpt)}&source=${encodeURIComponent(article.source)}&date=${encodeURIComponent(article.date)}&category=Comparison`}>
              <article style={{ background: "#18181b", border: "1px solid #27272a", borderRadius: "12px", padding: "24px", cursor: "pointer" }}>
                {article.image && <img src={article.image} alt={article.title} style={{ width: "100%", height: "160px", objectFit: "cover", borderRadius: "8px", marginBottom: "12px" }} onError={(e) => (e.currentTarget.style.display = "none")} />}
                <span style={{ background: "#fb923c18", color: "#fb923c", border: "1px solid #fb923c40", borderRadius: "4px", padding: "2px 8px", fontSize: "11px", fontWeight: 700 }}>COMPARISON</span>
                <h3 style={{ fontWeight: 700, fontSize: "16px", margin: "12px 0 8px", lineHeight: 1.35 }}>{article.title}</h3>
                <p style={{ color: "#71717a", fontSize: "14px", lineHeight: 1.5, margin: 0 }}>{article.excerpt?.slice(0, 120)}...</p>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#52525b", marginTop: "16px" }}>
                  <span>{article.source}</span><span>{timeAgo(article.date)}</span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}

"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

const categories = ["All", "News", "Community"];

const categoryColors: Record<string, string> = {
  News: "#22d3ee",
  Review: "#a78bfa",
  Comparison: "#fb923c",
  Guide: "#4ade80",
  Opinion: "#f472b6",
  Community: "#fb923c",
};

function CategoryBadge({ label }: { label: string }) {
  const color = categoryColors[label] || "#a1a1aa";
  return (
    <span style={{
      background: `${color}18`, color,
      border: `1px solid ${color}40`,
      borderRadius: "4px", padding: "2px 8px",
      fontSize: "11px", fontWeight: 700,
      letterSpacing: "0.08em", textTransform: "uppercase",
    }}>{label}</span>
  );
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function Home() {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchArticles()
  }, [])

  async function fetchArticles(category = "all", q = "") {
    setLoading(true)
    try {
      const res = await fetch(`/api/news?category=${category}&search=${q}&t=${Date.now()}`)
      const data = await res.json()
      setArticles(data.articles || [])
    } catch { setArticles([]) }
    setLoading(false)
  }

  function handleCategory(cat: string) {
    setActiveCategory(cat)
    fetchArticles(cat === "All" ? "all" : cat)
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    fetchArticles("all", search)
  }

  const featured = articles[0]
  const rest = articles.slice(1)

  return (
    <main>
      {/* NAV */}
      <nav style={{
        borderBottom: "1px solid #27272a", padding: "0 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: "60px", position: "sticky", top: 0,
        background: "rgba(9,9,11,0.92)", backdropFilter: "blur(12px)", zIndex: 40,
      }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "8px",
            background: "linear-gradient(135deg, #22d3ee, #6366f1)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px",
          }}>🤖</div>
          <span style={{ fontWeight: 800, fontSize: "18px", letterSpacing: "-0.02em" }}>
            WhatsOn<span style={{ color: "#22d3ee" }}>Bot</span>
          </span>
        </Link>
        <div style={{ display: "flex", gap: "24px", fontSize: "14px", color: "#a1a1aa" }}>
          {["News", "Reviews", "Guides", "Compare"].map((item) => (
            <Link key={item} href={`/${item.toLowerCase()}`} style={{ transition: "color 0.2s" }}>{item}</Link>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section style={{ padding: "72px 24px 48px", maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          background: "#22d3ee18", border: "1px solid #22d3ee40",
          borderRadius: "999px", padding: "4px 14px", marginBottom: "24px",
          fontSize: "13px", color: "#22d3ee", fontWeight: 600,
        }}>
          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22d3ee", display: "inline-block" }} />
          Live coverage · AI chatbot world
        </div>
        <h1 style={{
          fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 900,
          letterSpacing: "-0.04em", lineHeight: 1.05, margin: "0 0 20px", maxWidth: "800px",
        }}>
          Everything happening<br />
          in <span style={{
            background: "linear-gradient(90deg, #22d3ee, #6366f1)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>AI chatbots</span>
        </h1>
        <p style={{ fontSize: "18px", color: "#a1a1aa", maxWidth: "560px", lineHeight: 1.6, margin: "0 0 32px" }}>
          News, reviews, deep comparisons, and practical guides — covering ChatGPT, Claude, Gemini, Mistral, and every bot in between.
        </p>

        {/* Search */}
        <form onSubmit={handleSearch} style={{ display: "flex", gap: "10px", maxWidth: "480px", marginBottom: "32px" }}>
          <input
            type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search AI news..."
            style={{
              flex: 1, background: "#18181b", border: "1px solid #27272a",
              borderRadius: "8px", padding: "10px 14px", color: "#f4f4f5",
              fontSize: "14px", outline: "none",
            }}
          />
          <button type="submit" style={{
            background: "#22d3ee", color: "#09090b", border: "none",
            borderRadius: "8px", padding: "10px 20px", fontSize: "14px",
            fontWeight: 700, cursor: "pointer",
          }}>Search</button>
        </form>

        {/* Category pills */}
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {categories.map((cat) => (
            <button key={cat} onClick={() => handleCategory(cat)} style={{
              background: activeCategory === cat ? "#27272a" : "transparent",
              border: "1px solid #27272a",
              color: activeCategory === cat ? "#f4f4f5" : "#a1a1aa",
              borderRadius: "999px", padding: "6px 16px",
              fontSize: "13px", fontWeight: 500, cursor: "pointer",
            }}>{cat}</button>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      {loading ? (
        <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px 48px", textAlign: "center" }}>
          <div style={{ padding: "80px", color: "#a1a1aa" }}>
            <div style={{ fontSize: "32px", marginBottom: "16px" }}>🤖</div>
            Loading latest AI news...
          </div>
        </section>
      ) : featured && (
        <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px 48px" }}>
          <Link href={`/article?url=${encodeURIComponent(featured.url)}&title=${encodeURIComponent(featured.title)}&excerpt=${encodeURIComponent(featured.excerpt)}&source=${encodeURIComponent(featured.source)}&date=${encodeURIComponent(featured.date)}&category=${encodeURIComponent(featured.category)}`}>
            <div style={{
              background: "linear-gradient(135deg, #18181b 0%, #09090b 100%)",
              border: "1px solid #27272a", borderRadius: "16px", padding: "48px",
              position: "relative", overflow: "hidden", cursor: "pointer",
            }}>
              <div style={{
                position: "absolute", top: "-60px", right: "-60px",
                width: "300px", height: "300px", borderRadius: "50%",
                background: "radial-gradient(circle, #22d3ee08, transparent 70%)",
                pointerEvents: "none",
              }} />
              <div style={{ position: "relative" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                  <CategoryBadge label={featured.category} />
                  <span style={{ fontSize: "12px", color: "#71717a" }}>FEATURED · {featured.source}</span>
                </div>
                <h2 style={{
                  fontSize: "clamp(22px, 4vw, 40px)", fontWeight: 800,
                  letterSpacing: "-0.03em", lineHeight: 1.2, margin: "0 0 16px", maxWidth: "680px",
                }}>{featured.title}</h2>
                <p style={{ color: "#a1a1aa", fontSize: "16px", lineHeight: 1.6, maxWidth: "580px", margin: "0 0 24px" }}>
                  {featured.excerpt}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: "13px", color: "#71717a" }}>
                  <span>{timeAgo(featured.date)}</span>
                  <span>·</span>
                  <span style={{ color: "#22d3ee", fontWeight: 600 }}>Read more</span>
                </div>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* GRID */}
      {!loading && (
        <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px 80px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
            <h2 style={{ fontWeight: 700, fontSize: "20px", letterSpacing: "-0.02em", margin: 0 }}>Latest Stories</h2>
            <span style={{ fontSize: "13px", color: "#52525b" }}>{rest.length} stories</span>
          </div>
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px",
          }}>
            {rest.map((article, i) => (
              <Link key={i} href={`/article?url=${encodeURIComponent(article.url)}&title=${encodeURIComponent(article.title)}&excerpt=${encodeURIComponent(article.excerpt)}&source=${encodeURIComponent(article.source)}&date=${encodeURIComponent(article.date)}&category=${encodeURIComponent(article.category)}`}>
                <article style={{
                  background: "#18181b", border: "1px solid #27272a",
                  borderRadius: "12px", padding: "24px", height: "100%",
                  display: "flex", flexDirection: "column", gap: "12px", cursor: "pointer",
                }}>
                  {article.image && (
                    <img src={article.image} alt={article.title}
                      style={{ width: "100%", height: "160px", objectFit: "cover", borderRadius: "8px" }}
                      onError={(e) => (e.currentTarget.style.display = "none")}
                    />
                  )}
                  <CategoryBadge label={article.category} />
                  <h3 style={{ fontWeight: 700, fontSize: "16px", letterSpacing: "-0.02em", lineHeight: 1.35, margin: 0, flex: 1 }}>
                    {article.title}
                  </h3>
                  <p style={{ color: "#71717a", fontSize: "14px", lineHeight: 1.5, margin: 0 }}>
                    {article.excerpt?.slice(0, 120)}...
                  </p>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#52525b", marginTop: "auto" }}>
                    <span>{article.source}</span>
                    <span>{timeAgo(article.date)}</span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer style={{
        padding: "40px 24px", maxWidth: "1100px", margin: "0 auto",
        display: "flex", flexWrap: "wrap", alignItems: "center",
        justifyContent: "space-between", gap: "16px",
        borderTop: "1px solid #27272a", fontSize: "13px", color: "#52525b",
      }}>
        <div><strong style={{ color: "#a1a1aa" }}>WhatsOnBot.com</strong> — AI Chatbot News & Reviews</div>
        <div style={{ display: "flex", gap: "20px" }}>
          <Link href="/about" style={{ color: "#52525b" }}>About</Link>
          <Link href="/privacy" style={{ color: "#52525b" }}>Privacy</Link>
          <Link href="/contact" style={{ color: "#52525b" }}>Contact</Link>
          <a href="mailto:info@selectauthority.com" style={{ color: "#52525b" }}>Advertise</a>
        </div>
        <div>© 2026 WhatsOnBot · All rights reserved</div>
      </footer>
    </main>
  );
}

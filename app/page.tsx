"use client";
import Link from "next/link";

const featuredPost = {
  slug: "gpt-5-vs-claude-4-vs-gemini-ultra",
  title: "GPT-5 vs Claude 4 vs Gemini Ultra: The 2025 Chatbot Showdown",
  excerpt:
    "We put the three biggest AI chatbots through 200 real-world tasks. The results will surprise you.",
  category: "Comparison",
  date: "April 10, 2025",
  readTime: "12 min read",
};

const posts = [
  {
    slug: "openai-operator-agents",
    title: "OpenAI's Operator Agents Are Reshaping How We Work",
    excerpt: "Agentic AI is no longer theoretical. Here's what Operator actually does — and what it can't yet.",
    category: "News",
    date: "April 8, 2025",
    readTime: "7 min read",
  },
  {
    slug: "claude-mcp-guide",
    title: "Beginners Guide to Claude's Model Context Protocol",
    excerpt: "MCP is transforming Claude from a chatbot into a connected workflow engine. Here's how it works.",
    category: "Guide",
    date: "April 6, 2025",
    readTime: "9 min read",
  },
  {
    slug: "gemini-live-review",
    title: "Gemini Live Review: Google's Real-Time AI Assistant",
    excerpt: "We spent two weeks using Gemini Live exclusively. Pros, cons, and who it's really for.",
    category: "Review",
    date: "April 4, 2025",
    readTime: "8 min read",
  },
  {
    slug: "llm-pricing-2025",
    title: "AI Chatbot Pricing in 2025: Every Plan Compared",
    excerpt: "Free tiers, Pro plans, API costs — the complete breakdown across all major chatbot providers.",
    category: "Guide",
    date: "April 2, 2025",
    readTime: "10 min read",
  },
  {
    slug: "mistral-le-chat",
    title: "Mistral's Le Chat Just Got Way More Powerful",
    excerpt: "The European challenger to OpenAI launched image generation, web search, and more.",
    category: "News",
    date: "March 30, 2025",
    readTime: "5 min read",
  },
  {
    slug: "perplexity-vs-chatgpt-search",
    title: "Perplexity vs ChatGPT Search: Which Finds Better Answers?",
    excerpt: "AI search is eating traditional search. But which AI search tool wins? We tested both rigorously.",
    category: "Comparison",
    date: "March 28, 2025",
    readTime: "11 min read",
  },
];

const categories = ["All", "News", "Reviews", "Comparisons", "Guides", "Opinions"];

const categoryColors: Record<string, string> = {
  News: "#22d3ee",
  Review: "#a78bfa",
  Comparison: "#fb923c",
  Guide: "#4ade80",
  Opinion: "#f472b6",
};

function CategoryBadge({ label }: { label: string }) {
  const color = categoryColors[label] || "#a1a1aa";
  return (
    <span style={{
      background: `${color}18`,
      color,
      border: `1px solid ${color}40`,
      borderRadius: "4px",
      padding: "2px 8px",
      fontSize: "11px",
      fontWeight: 700,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
    }}>
      {label}
    </span>
  );
}

export default function Home() {
  return (
    <main>
      {/* NAV */}
      <nav style={{
        borderBottom: "1px solid #27272a",
        padding: "0 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "60px",
        position: "sticky",
        top: 0,
        background: "rgba(9,9,11,0.92)",
        backdropFilter: "blur(12px)",
        zIndex: 40,
      }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "8px",
            background: "linear-gradient(135deg, #22d3ee, #6366f1)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "16px",
          }}>🤖</div>
          <span style={{ fontWeight: 800, fontSize: "18px", letterSpacing: "-0.02em" }}>
            WhatsOn<span style={{ color: "#22d3ee" }}>Bot</span>
          </span>
        </Link>
        <div style={{ display: "flex", gap: "24px", fontSize: "14px", color: "#a1a1aa" }}>
          {["News", "Reviews", "Guides", "Compare"].map((item) => (
            <Link key={item} href={`/${item.toLowerCase()}`} style={{ transition: "color 0.2s" }}
              
              >
              {item}
            </Link>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        padding: "72px 24px 48px",
        maxWidth: "1100px",
        margin: "0 auto",
      }}>
        <div className="fade-up" style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          background: "#22d3ee18", border: "1px solid #22d3ee40",
          borderRadius: "999px", padding: "4px 14px", marginBottom: "24px",
          fontSize: "13px", color: "#22d3ee", fontWeight: 600,
        }}>
          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22d3ee", display: "inline-block" }} />
          Live coverage · AI chatbot world
        </div>
        <h1 className="fade-up-delay-1" style={{
          fontSize: "clamp(36px, 6vw, 72px)",
          fontWeight: 900,
          letterSpacing: "-0.04em",
          lineHeight: 1.05,
          margin: "0 0 20px",
          maxWidth: "800px",
        }}>
          Everything happening<br />
          in <span style={{
            background: "linear-gradient(90deg, #22d3ee, #6366f1)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>AI chatbots</span>
        </h1>
        <p className="fade-up-delay-2" style={{
          fontSize: "18px", color: "#a1a1aa", maxWidth: "560px",
          lineHeight: 1.6, margin: "0 0 40px",
        }}>
          News, reviews, deep comparisons, and practical guides — covering ChatGPT, Claude, Gemini, Mistral, and every bot in between.
        </p>

        {/* Category pills */}
        <div className="fade-up-delay-3" style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {categories.map((cat) => (
            <button key={cat} style={{
              background: cat === "All" ? "#27272a" : "transparent",
              border: "1px solid #27272a",
              color: cat === "All" ? "#f4f4f5" : "#a1a1aa",
              borderRadius: "999px",
              padding: "6px 16px",
              fontSize: "13px",
              fontWeight: 500,
              cursor: "pointer",
              transition: "all 0.2s",
            }}>
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px 48px" }}>
        <Link href={`/posts/${featuredPost.slug}`}>
          <div style={{
            background: "linear-gradient(135deg, #18181b 0%, #09090b 100%)",
            border: "1px solid #27272a",
            borderRadius: "16px",
            padding: "48px",
            position: "relative",
            overflow: "hidden",
            cursor: "pointer",
            transition: "border-color 0.3s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.borderColor = "#22d3ee40")}
          onMouseOut={(e) => (e.currentTarget.style.borderColor = "#27272a")}>
            {/* Background glow */}
            <div style={{
              position: "absolute", top: "-60px", right: "-60px",
              width: "300px", height: "300px", borderRadius: "50%",
              background: "radial-gradient(circle, #22d3ee08, transparent 70%)",
              pointerEvents: "none",
            }} />
            <div style={{ position: "relative" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                <CategoryBadge label={featuredPost.category} />
                <span style={{ fontSize: "12px", color: "#71717a" }}>FEATURED</span>
              </div>
              <h2 style={{
                fontSize: "clamp(22px, 4vw, 40px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.2,
                margin: "0 0 16px",
                maxWidth: "680px",
              }}>
                {featuredPost.title}
              </h2>
              <p style={{ color: "#a1a1aa", fontSize: "16px", lineHeight: 1.6, maxWidth: "580px", margin: "0 0 24px" }}>
                {featuredPost.excerpt}
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: "13px", color: "#71717a" }}>
                <span>{featuredPost.date}</span>
                <span>·</span>
                <span>{featuredPost.readTime}</span>
                <span style={{
                  marginLeft: "8px", color: "#22d3ee", fontWeight: 600,
                  display: "flex", alignItems: "center", gap: "4px",
                }}>
                  Read more →
                </span>
              </div>
            </div>
          </div>
        </Link>
      </section>

      {/* GRID */}
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px 80px" }}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          marginBottom: "24px",
        }}>
          <h2 style={{ fontWeight: 700, fontSize: "20px", letterSpacing: "-0.02em", margin: 0 }}>Latest Stories</h2>
          <Link href="/news" style={{ fontSize: "13px", color: "#22d3ee", fontWeight: 600 }}>View all →</Link>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "20px",
        }}>
          {posts.map((post) => (
            <Link key={post.slug} href={`/posts/${post.slug}`}>
              <article style={{
                background: "#18181b",
                border: "1px solid #27272a",
                borderRadius: "12px",
                padding: "24px",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                cursor: "pointer",
                transition: "all 0.25s",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = "#3f3f46";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = "#27272a";
                e.currentTarget.style.transform = "translateY(0)";
              }}>
                <CategoryBadge label={post.category} />
                <h3 style={{
                  fontWeight: 700, fontSize: "16px",
                  letterSpacing: "-0.02em", lineHeight: 1.35,
                  margin: 0, flex: 1,
                }}>
                  {post.title}
                </h3>
                <p style={{ color: "#71717a", fontSize: "14px", lineHeight: 1.5, margin: 0 }}>
                  {post.excerpt}
                </p>
                <div style={{ display: "flex", gap: "10px", fontSize: "12px", color: "#52525b", marginTop: "auto" }}>
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section style={{
        background: "#18181b",
        borderTop: "1px solid #27272a",
        borderBottom: "1px solid #27272a",
        padding: "64px 24px",
        textAlign: "center",
      }}>
        <div style={{ maxWidth: "480px", margin: "0 auto" }}>
          <div style={{ fontSize: "32px", marginBottom: "16px" }}>🤖</div>
          <h2 style={{ fontWeight: 800, fontSize: "26px", letterSpacing: "-0.03em", margin: "0 0 12px" }}>
            Stay ahead of the bots
          </h2>
          <p style={{ color: "#a1a1aa", fontSize: "15px", lineHeight: 1.6, margin: "0 0 28px" }}>
            Weekly digest of the most important AI chatbot developments. No hype — just signal.
          </p>
          <div style={{ display: "flex", gap: "10px", maxWidth: "380px", margin: "0 auto" }}>
            <input
              type="email"
              placeholder="your@email.com"
              style={{
                flex: 1,
                background: "#09090b",
                border: "1px solid #27272a",
                borderRadius: "8px",
                padding: "10px 14px",
                color: "#f4f4f5",
                fontSize: "14px",
                outline: "none",
              }}
            />
            <button style={{
              background: "#22d3ee",
              color: "#09090b",
              border: "none",
              borderRadius: "8px",
              padding: "10px 20px",
              fontSize: "14px",
              fontWeight: 700,
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}>
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: "40px 24px",
        maxWidth: "1100px",
        margin: "0 auto",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "16px",
        borderTop: "1px solid #27272a",
        fontSize: "13px",
        color: "#52525b",
      }}>
        <div>
          <strong style={{ color: "#a1a1aa" }}>WhatsOnBot.com</strong> — AI Chatbot News & Reviews
        </div>
        <div style={{ display: "flex", gap: "20px" }}>
          <Link href="/about" style={{ color: "#52525b" }}>About</Link>
          <Link href="/privacy" style={{ color: "#52525b" }}>Privacy</Link>
          <Link href="/contact" style={{ color: "#52525b" }}>Contact</Link>
          <a href="mailto:info@selectauthority.com" style={{ color: "#52525b" }}>Advertise</a>
        </div>
        <div>© 2025 WhatsOnBot · All rights reserved</div>
      </footer>
    </main>
  );
}

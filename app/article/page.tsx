"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ArticleContent() {
  const params = useSearchParams();
  const title = params.get("title") || "";
  const excerpt = params.get("excerpt") || "";
  const url = params.get("url") || "";
  const source = params.get("source") || "";
  const date = params.get("date") || "";
  const category = params.get("category") || "";

  const categoryColors: Record<string, string> = {
    News: "#22d3ee", Review: "#a78bfa", Comparison: "#fb923c",
    Guide: "#4ade80", Opinion: "#f472b6", Community: "#fb923c",
  };
  const color = categoryColors[category] || "#a1a1aa";

  return (
    <main style={{ maxWidth: "740px", margin: "0 auto", padding: "60px 24px" }}>
      <a href="/" style={{ color: "#22d3ee", fontSize: "14px", fontWeight: 600, textDecoration: "none" }}>← Back to home</a>
      <div style={{ marginTop: "32px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
          <span style={{
            background: `${color}18`, color, border: `1px solid ${color}40`,
            borderRadius: "4px", padding: "2px 8px", fontSize: "11px", fontWeight: 700,
          }}>{category.toUpperCase()}</span>
          <span style={{ fontSize: "13px", color: "#71717a" }}>{source}</span>
          {date && <span style={{ fontSize: "13px", color: "#71717a" }}>{new Date(date).toLocaleDateString()}</span>}
        </div>
        <h1 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.2, marginBottom: "24px" }}>
          {title}
        </h1>
        <div style={{ background: "#18181b", border: "1px solid #27272a", borderRadius: "16px", padding: "32px", marginBottom: "32px" }}>
          <p style={{ color: "#a1a1aa", fontSize: "18px", lineHeight: 1.8, margin: 0 }}>{excerpt}</p>
        </div>
        <div style={{ background: "#18181b", border: "1px solid #22d3ee40", borderRadius: "16px", padding: "32px", textAlign: "center" }}>
          <p style={{ color: "#a1a1aa", marginBottom: "20px" }}>Read the full article on {source}</p>
          <a href={url} target="_blank" rel="noopener noreferrer" style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "#22d3ee", color: "#09090b", padding: "12px 28px",
            borderRadius: "8px", fontWeight: 700, textDecoration: "none", fontSize: "15px",
          }}>
            Read Full Article on {source}
          </a>
        </div>
      </div>
    </main>
  );
}

export default function ArticlePage() {
  return (
    <Suspense fallback={<div style={{ textAlign: "center", padding: "80px", color: "#a1a1aa" }}>Loading...</div>}>
      <ArticleContent />
    </Suspense>
  );
}

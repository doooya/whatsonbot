export default function PostPage({ params }: { params: { slug: string } }) {
  return (
    <main style={{ maxWidth: "740px", margin: "0 auto", padding: "60px 24px" }}>
      <a href="/" style={{ color: "#22d3ee", fontSize: "14px", fontWeight: 600, textDecoration: "none" }}>← Back to home</a>
      <div style={{ marginTop: "32px", padding: "48px", background: "#18181b", border: "1px solid #27272a", borderRadius: "16px", textAlign: "center" }}>
        <div style={{ fontSize: "48px", marginBottom: "16px" }}>🤖</div>
        <h1 style={{ fontSize: "24px", fontWeight: 800, marginBottom: "16px" }}>Article Coming Soon</h1>
        <p style={{ color: "#a1a1aa", lineHeight: 1.6 }}>We are working on full article pages. Check back soon for the complete story.</p>
        <a href="/" style={{ display: "inline-block", marginTop: "24px", background: "#22d3ee", color: "#09090b", padding: "10px 24px", borderRadius: "8px", fontWeight: 700, textDecoration: "none" }}>Back to Home</a>
      </div>
    </main>
  )
}

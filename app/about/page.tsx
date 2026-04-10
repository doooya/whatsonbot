export default function AboutPage() {
  return (
    <main style={{ maxWidth: "740px", margin: "0 auto", padding: "60px 24px" }}>
      <a href="/" style={{ color: "#22d3ee", fontSize: "14px", fontWeight: 600, textDecoration: "none" }}>← Back to home</a>
      <h1 style={{ fontSize: "40px", fontWeight: 900, letterSpacing: "-0.03em", margin: "24px 0 24px" }}>About WhatsOnBot</h1>
      <div style={{ background: "#18181b", border: "1px solid #27272a", borderRadius: "16px", padding: "40px" }}>
        <p style={{ color: "#a1a1aa", lineHeight: 1.8, marginBottom: "16px" }}>WhatsOnBot is an independent news and review platform covering the rapidly evolving world of AI chatbots.</p>
        <p style={{ color: "#a1a1aa", lineHeight: 1.8, marginBottom: "16px" }}>We cover ChatGPT, Claude, Gemini, Mistral, Perplexity and every major AI assistant with honest reviews, comparisons and practical guides.</p>
        <p style={{ color: "#a1a1aa", lineHeight: 1.8 }}>For enquiries contact us at <a href="mailto:info@selectauthority.com" style={{ color: "#22d3ee" }}>info@selectauthority.com</a></p>
      </div>
    </main>
  )
}

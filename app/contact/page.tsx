export default function ContactPage() {
  return (
    <main style={{ maxWidth: "740px", margin: "0 auto", padding: "60px 24px" }}>
      <a href="/" style={{ color: "#22d3ee", fontSize: "14px", fontWeight: 600, textDecoration: "none" }}>← Back to home</a>
      <h1 style={{ fontSize: "40px", fontWeight: 900, letterSpacing: "-0.03em", margin: "24px 0 24px" }}>Contact</h1>
      <div style={{ background: "#18181b", border: "1px solid #27272a", borderRadius: "16px", padding: "40px", marginBottom: "20px" }}>
        <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "12px" }}>🏷️ Domain Acquisition</h2>
        <p style={{ color: "#a1a1aa", marginBottom: "12px" }}>Interested in purchasing WhatsOnBot.com?</p>
        <a href="mailto:info@selectauthority.com" style={{ color: "#22d3ee", fontWeight: 700, fontSize: "18px" }}>info@selectauthority.com</a>
      </div>
      <div style={{ background: "#18181b", border: "1px solid #27272a", borderRadius: "16px", padding: "40px" }}>
        <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "12px" }}>📬 General Enquiries</h2>
        <a href="mailto:info@selectauthority.com" style={{ color: "#22d3ee", fontWeight: 700, fontSize: "18px" }}>info@selectauthority.com</a>
      </div>
    </main>
  )
}

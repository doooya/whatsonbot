import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "WhatsOnBot – AI Chatbot News, Reviews & Comparisons",
  description:
    "Stay up to date with the latest AI chatbot news, product releases, comparisons, and guides. WhatsOnBot is your go-to source for everything happening in the world of AI bots.",
  keywords: [
    "AI chatbot news","ChatGPT updates","Claude AI","Gemini AI",
    "AI assistant reviews","chatbot comparisons","large language models",
    "LLM news","AI tools","WhatsOnBot",
  ],
  authors: [{ name: "Nada Emara" }],
  openGraph: {
    title: "WhatsOnBot – AI Chatbot News, Reviews & Comparisons",
    description: "Your go-to source for AI chatbot news, product reviews, and expert comparisons.",
    url: "https://whatsonbot.com",
    siteName: "WhatsOnBot",
    type: "website",
  },
  other: {
    "google-adsense-account": "ca-pub-5906025502715825",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-5906025502715825" />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5906025502715825"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        {/* Replace G-PLACEHOLDER with your new GA4 ID for whatsonbot.com */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-PLACEHOLDER" strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-PLACEHOLDER');
        `}</Script>
      </head>
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#09090b", color: "#f4f4f5" }}>
        {/* Yellow for-sale banner */}
        <div style={{
          width: "100%", background: "#facc15", color: "#18181b",
          textAlign: "center", padding: "8px 16px", fontSize: "14px",
          fontWeight: 600, letterSpacing: "0.02em"
        }}>
          🌐 This domain is{" "}
          <a href="mailto:info@selectauthority.com?subject=WhatsOnBot.com - Domain Inquiry"
            style={{ textDecoration: "underline", color: "inherit" }}>FOR SALE</a>
          {" "}— Contact{" "}
          <a href="mailto:info@selectauthority.com" style={{ textDecoration: "underline", color: "inherit" }}>
            info@selectauthority.com
          </a>
        </div>
        {children}
      </body>
    </html>
  );
}

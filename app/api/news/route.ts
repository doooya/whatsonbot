import { NextResponse } from 'next/server'

const NEWS_API_KEY = process.env.NEWS_API_KEY

async function fetchNewsAPI() {
  try {
    const res = await fetch(
      `https://newsapi.org/v2/everything?q=AI+chatbot+OR+ChatGPT+OR+Claude+OR+Gemini+OR+LLM&language=en&sortBy=publishedAt&pageSize=20&apiKey=${NEWS_API_KEY}`,
      { next: { revalidate: 3600 } }
    )
    const data = await res.json()
    return (data.articles || []).map((a: any) => ({
      id: a.url,
      title: a.title,
      excerpt: a.description || '',
      url: a.url,
      image: a.urlToImage,
      source: a.source?.name || 'News',
      date: a.publishedAt,
      category: 'News',
    }))
  } catch { return [] }
}

async function fetchRSS(url: string, sourceName: string, category: string) {
  try {
    const res = await fetch(
      `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(url)}&count=10`,
      { next: { revalidate: 3600 } }
    )
    const data = await res.json()
    return (data.items || []).map((a: any) => ({
      id: a.link,
      title: a.title,
      excerpt: a.description?.replace(/<[^>]*>/g, '').slice(0, 200) || '',
      url: a.link,
      image: a.thumbnail || a.enclosure?.link || null,
      source: sourceName,
      date: a.pubDate,
      category,
    }))
  } catch { return [] }
}

async function fetchReddit() {
  try {
    const subs = ['artificial', 'ChatGPT', 'MachineLearning']
    const results = await Promise.all(subs.map(async (sub) => {
      const res = await fetch(
        `https://www.reddit.com/r/${sub}/hot.json?limit=5`,
        { next: { revalidate: 3600 } }
      )
      const data = await res.json()
      return (data.data?.children || []).map((p: any) => ({
        id: p.data.url,
        title: p.data.title,
        excerpt: p.data.selftext?.slice(0, 200) || `From r/${sub}`,
        url: `https://reddit.com${p.data.permalink}`,
        image: p.data.thumbnail?.startsWith('http') ? p.data.thumbnail : null,
        source: `r/${sub}`,
        date: new Date(p.data.created_utc * 1000).toISOString(),
        category: 'Community',
      }))
    }))
    return results.flat()
  } catch { return [] }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category') || 'all'
  const search = searchParams.get('search') || ''

  const [newsAPI, techcrunch, verge, wired, reddit] = await Promise.all([
    fetchNewsAPI(),
    fetchRSS('https://techcrunch.com/category/artificial-intelligence/feed/', 'TechCrunch', 'News'),
    fetchRSS('https://www.theverge.com/ai-artificial-intelligence/rss/index.xml', 'The Verge', 'News'),
    fetchRSS('https://www.wired.com/feed/tag/artificial-intelligence/latest/rss', 'Wired', 'News'),
    fetchReddit(),
  ])

  let articles = [...newsAPI, ...techcrunch, ...verge, ...wired, ...reddit]
    .filter(a => a.title && a.title !== '[Removed]')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  if (search) {
    articles = articles.filter(a =>
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(search.toLowerCase())
    )
  }

  if (category !== 'all') {
    articles = articles.filter(a => a.category.toLowerCase() === category.toLowerCase())
  }

  return NextResponse.json({ articles: articles.slice(0, 50) })
}

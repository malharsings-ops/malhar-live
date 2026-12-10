import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  // Malhar wants assistants to be able to answer questions about him, so the
  // AI crawlers are named explicitly rather than left to the wildcard.
  const assistants = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-User',
    'Claude-SearchBot',
    'anthropic-ai',
    'Google-Extended',
    'PerplexityBot',
    'Perplexity-User',
    'Applebot',
    'Applebot-Extended',
    'Bingbot',
    'CCBot',
    'meta-externalagent',
  ]
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: assistants, allow: '/' },
    ],
    sitemap: 'https://malhar-live.vercel.app/sitemap.xml',
    host: 'https://malharlive.com',
  }
}

import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/seo';

const DISALLOWED_PATHS = ['/api/', '/_next/', '/admin/', '/private/', '/*.json$'];

const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-Web',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Meta-ExternalAgent',
  'Amazonbot',
  'cohere-ai',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: DISALLOWED_PATHS,
      },
      ...AI_CRAWLERS.map(bot => ({
        userAgent: bot,
        allow: ['/', '/llms.txt', '/llms-full.txt'],
        disallow: DISALLOWED_PATHS,
      })),
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}

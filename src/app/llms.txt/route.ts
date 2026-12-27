import { siteConfig } from '@/config/site';
import { companyInfo } from '@/data/company';
import { serviceDivisions } from '@/data/services';
import { products } from '@/data/products';
import { projects } from '@/data/projects';
import { industries } from '@/data/industries';
import { faqs } from '@/data/faq';
import { getPublishedPosts } from '@/lib/blog';

export const revalidate = 3600;

export async function GET() {
  const posts = await getPublishedPosts();
  const baseUrl = siteConfig.url;

  const lines: string[] = [
    `# ${siteConfig.name}`,
    '',
    `> ${siteConfig.tagline} ${siteConfig.description}`,
    '',
    `- Website: ${baseUrl}`,
    `- Full LLM Context: ${baseUrl}/llms-full.txt`,
    `- Sitemap: ${baseUrl}/sitemap.xml`,
    `- Location: ${siteConfig.location}`,
    `- Contact Email: ${siteConfig.email}`,
    `- Phone / WhatsApp: ${siteConfig.phone}`,
    `- Working Hours: ${siteConfig.workingHours}`,
    '',
    '## Core Facts & Differentiators (E-E-A-T)',
    '',
    `- **Mission**: ${companyInfo.mission}`,
    `- **Code & IP Ownership**: 100% source code, database, and intellectual property ownership transferred to the client with Day-1 GitHub repository visibility.`,
    `- **Pricing Model**: Transparent milestone-based pricing with zero per-user SaaS tax.`,
    `- **Warranty & SLA**: 90-day post-launch bug-free warranty with optional SLA support.`,
    '',
    '## Service Divisions',
    '',
  ];

  for (const division of serviceDivisions) {
    lines.push(`### ${division.number}. ${division.title}`);
    lines.push(`${division.description}`);
    for (const service of division.services) {
      lines.push(`- **${service.title}** ([Solutions](${baseUrl}/solutions#${service.id})): ${service.shortDescription}`);
    }
    lines.push('');
  }

  lines.push('## Proprietary Products');
  lines.push('');
  for (const product of products) {
    const statusLabel = product.status === 'live' ? 'Live' : 'Coming Soon';
    lines.push(`- **${product.name}** (${statusLabel} — ${product.category}): ${product.tagline} ${product.description}`);
  }
  lines.push('');

  lines.push('## Selected Case Studies');
  lines.push('');
  for (const project of projects) {
    lines.push(`- [${project.title}](${baseUrl}/portfolio/${project.id}) (${project.category}, ${project.year}): ${project.description} Impact: ${project.impact}.`);
  }
  lines.push('');

  lines.push('## Industries Served');
  lines.push('');
  for (const industry of industries) {
    lines.push(`- **${industry.name}** ([Industries](${baseUrl}/industries#${industry.slug})): ${industry.description}`);
  }
  lines.push('');

  if (posts.length > 0) {
    lines.push('## Published Articles');
    lines.push('');
    for (const post of posts) {
      lines.push(`- [${post.title}](${baseUrl}/blog/${post.slug}) (${post.category}): ${post.excerpt}`);
    }
    lines.push('');
  }

  lines.push('## Frequently Asked Questions');
  lines.push('');
  for (const faq of faqs) {
    lines.push(`- **${faq.question}** ${faq.answer}`);
  }
  lines.push('');

  lines.push('## Key Pages');
  lines.push('');
  lines.push(`- [Home](${baseUrl}/): Overview, ROI calculator, engagement models, security & SLA, and FAQs.`);
  lines.push(`- [Solutions](${baseUrl}/solutions): Detailed breakdown of all custom software, CRM, web, and AI services.`);
  lines.push(`- [Products](${baseUrl}/products): Leadify CRM, Kyra Enterprises ERP, Mindora, and upcoming SaaS products.`);
  lines.push(`- [Portfolio](${baseUrl}/portfolio): Client case studies and live deployments.`);
  lines.push(`- [Industries](${baseUrl}/industries): Sector-specific solutions for healthcare, hospitality, education, retail, and more.`);
  lines.push(`- [About](${baseUrl}/about): Company mission, engineering philosophy, values, and leadership.`);
  lines.push(`- [Blog](${baseUrl}/blog): Technical guides and engineering insights.`);
  lines.push(`- [Contact](${baseUrl}/contact): Project inquiry form and discovery call booking.`);

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}

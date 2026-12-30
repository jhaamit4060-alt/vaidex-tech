import { siteConfig } from '@/config/site';
import {
  companyInfo,
  teamMembers,
  testimonials,
  developmentApproach,
  technologyExpertise,
} from '@/data/company';
import { serviceDivisions } from '@/data/services';
import { products } from '@/data/products';
import { projects } from '@/data/projects';
import { industries } from '@/data/industries';
import { faqs } from '@/data/faq';
import { getPublishedPosts } from '@/lib/blog';
import { getOpenJobs } from '@/lib/jobs';

export const dynamic = 'force-dynamic';

export async function GET() {
  const [posts, jobs] = await Promise.all([getPublishedPosts(), getOpenJobs()]);
  const baseUrl = siteConfig.url;

  const timestamps = [
    ...posts.map(p => new Date(p.updatedAt).getTime()),
    ...jobs.map(j => new Date(j.updatedAt).getTime()),
  ].filter(Number.isFinite);
  const lastUpdated =
    timestamps.length > 0
      ? new Date(Math.max(...timestamps)).toISOString()
      : new Date().toISOString();

  const lines: string[] = [
    `# ${siteConfig.name} — Complete Knowledge Base`,
    '',
    `> ${siteConfig.tagline} ${siteConfig.description}`,
    '',
    `Source: ${baseUrl} | Concise index: ${baseUrl}/llms.txt | Last Updated: ${lastUpdated}`,
    '',
    '---',
    '',
    '## 1. Company Profile & E-E-A-T Credentials',
    '',
    `- **Legal / Brand Name**: ${companyInfo.name}`,
    `- **Tagline**: ${companyInfo.tagline}`,
    `- **Mission**: ${companyInfo.mission}`,
    `- **Vision**: ${companyInfo.vision}`,
    `- **Engineering Philosophy**: ${companyInfo.philosophy}`,
    `- **Delivery Model**: ${siteConfig.workingModel}`,
    `- **Location**: ${siteConfig.location}`,
    `- **Contact**: ${siteConfig.email} | ${siteConfig.phone} | ${siteConfig.workingHours}`,
    `- **Social Profiles**: LinkedIn (${siteConfig.socialLinks.linkedin}), GitHub (${siteConfig.socialLinks.github}), Twitter (${siteConfig.socialLinks.twitter})`,
    '',
    '### Core Values',
    '',
    ...companyInfo.values.map(v => `- **${v.title}**: ${v.description}`),
    '',
    '### Leadership & Engineering Team',
    '',
    ...teamMembers.map(m => `- **${m.name}** (${m.role}): ${m.bio}`),
    '',
    '### Technology Stack',
    '',
    `- **Frontend**: ${technologyExpertise.frontend.join(', ')}`,
    `- **Backend**: ${technologyExpertise.backend.join(', ')}`,
    `- **Databases**: ${technologyExpertise.databases.join(', ')}`,
    `- **AI & Automation**: ${technologyExpertise.ai.join(', ')}`,
    `- **Infrastructure & DevOps**: ${technologyExpertise.infrastructure.join(', ')}`,
    `- **Testing & QA**: ${technologyExpertise.testing.join(', ')}`,
    '',
    '### Delivery Methodology',
    '',
    ...developmentApproach.map(
      step => `- **${step.phase} — ${step.title}**: ${step.description} (Activities: ${step.activities.join(', ')})`
    ),
    '',
    '---',
    '',
    '## 2. Services & Solutions',
    '',
  ];

  for (const division of serviceDivisions) {
    lines.push(`### Division ${division.number}: ${division.title}`);
    lines.push(`${division.description}`);
    lines.push('');
    for (const service of division.services) {
      lines.push(`#### ${service.title}`);
      lines.push(`URL: ${baseUrl}/solutions#${service.id}`);
      lines.push('');
      lines.push(service.fullDescription);
      lines.push('');
      lines.push(`- **Key Benefits**: ${service.benefits.join('; ')}`);
      lines.push(`- **Technologies**: ${service.technologies.join(', ')}`);
      lines.push(`- **Common Use Cases**: ${service.useCases.join('; ')}`);
      lines.push('');
    }
  }

  lines.push('---', '', '## 3. Proprietary Products', '');
  for (const product of products) {
    lines.push(`### ${product.name} (${product.status === 'live' ? 'Live' : 'Coming Soon'})`);
    lines.push(`- **Category**: ${product.category}`);
    lines.push(`- **Tagline**: ${product.tagline}`);
    lines.push(`- **Summary**: ${product.longDescription || product.description}`);
    lines.push(`- **Features**: ${product.features.join('; ')}`);
    lines.push(`- **Tech Stack**: ${product.technologies.join(', ')}`);
    if (product.websiteUrl.startsWith('http')) {
      lines.push(`- **Live URL**: ${product.websiteUrl}`);
    }
    lines.push('');
  }

  lines.push('---', '', '## 4. Client Case Studies & Portfolio', '');
  for (const project of projects) {
    lines.push(`### ${project.title} (${project.year})`);
    lines.push(`- **URL**: ${baseUrl}/portfolio/${project.id}`);
    lines.push(`- **Category**: ${project.category}`);
    if (project.clientName) lines.push(`- **Client**: ${project.clientName}`);
    lines.push(`- **Overview**: ${project.overview}`);
    lines.push(`- **Challenge**: ${project.challenge}`);
    lines.push(`- **Solution**: ${project.solution}`);
    lines.push(`- **Measured Impact**: ${project.impact}`);
    lines.push(`- **Technologies**: ${project.technologies.join(', ')}`);
    if (project.liveUrl) lines.push(`- **Live Deployment**: ${project.liveUrl}`);
    lines.push('');
  }

  lines.push('---', '', '## 5. Industries Served', '');
  for (const industry of industries) {
    lines.push(`### ${industry.name}`);
    lines.push(`- **URL**: ${baseUrl}/industries#${industry.slug}`);
    lines.push(`- **Overview**: ${industry.description}`);
    lines.push(`- **Challenges Addressed**: ${industry.challenges.join('; ')}`);
    lines.push(`- **Solutions Delivered**: ${industry.solutions.join('; ')}`);
    lines.push(`- **Use Cases**: ${industry.useCases.join('; ')}`);
    lines.push('');
  }

  lines.push('---', '', '## 6. Client Testimonials', '');
  for (const t of testimonials) {
    lines.push(`- **"${t.content}"** — ${t.name}, ${t.role} at ${t.company} (${t.metric})`);
  }
  lines.push('');

  lines.push('---', '', '## 7. Frequently Asked Questions (AEO)', '');
  for (const faq of faqs) {
    lines.push(`### ${faq.question}`);
    lines.push(faq.answer);
    lines.push('');
  }

  if (posts.length > 0) {
    lines.push('---', '', '## 8. Blog & Engineering Insights', '');
    for (const post of posts) {
      lines.push(`### ${post.title}`);
      lines.push(`- **URL**: ${baseUrl}/blog/${post.slug}`);
      lines.push(`- **Category**: ${post.category} | **Author**: ${post.author} | **Published**: ${post.createdAt}`);
      lines.push(`- **Tags**: ${post.tags.join(', ')}`);
      lines.push(`- **Summary**: ${post.excerpt}`);
      lines.push('');
    }
  }

  lines.push('---', '', '## 9. Careers & Open Roles', '');
  lines.push(`Careers Portal: ${baseUrl}/careers`);
  lines.push('');
  if (jobs.length > 0) {
    for (const job of jobs) {
      lines.push(`### ${job.title}`);
      lines.push(`- **URL**: ${baseUrl}/careers/${job.slug}`);
      lines.push(
        `- **Department**: ${job.department} | **Work Mode**: ${job.workMode} | **Type**: ${job.employmentType}`
      );
      lines.push(
        `- **Location**: ${job.location} | **Experience**: ${job.experience}${job.salaryRange ? ` | **Compensation**: ${job.salaryRange}` : ''}`
      );
      if (job.skills.length > 0) {
        lines.push(`- **Skills**: ${job.skills.join(', ')}`);
      }
      lines.push(`- **Summary**: ${job.summary}`);
      lines.push('');
    }
  } else {
    lines.push(
      `No open positions are currently listed. General applications can be submitted via ${baseUrl}/contact.`
    );
    lines.push('');
  }

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=0, must-revalidate',
    },
  });
}

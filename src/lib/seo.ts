import type { Metadata } from 'next';
import type { BlogPost, Industry, JobPosting, Product, SEOData, ServiceDivision } from '@/types';
import { siteConfig as baseSiteConfig } from '@/config/site';
import { companyInfo, teamMembers } from '@/data/company';

const normalizedSiteUrl = baseSiteConfig.url.replace(/\/+$/, '');

export const siteConfig = {
  name: baseSiteConfig.name,
  tagline: baseSiteConfig.tagline,
  description: baseSiteConfig.description,
  url: normalizedSiteUrl,
  ogImage: '/opengraph-image',
  twitterHandle: baseSiteConfig.twitterHandle,
  email: baseSiteConfig.email,
  phone: baseSiteConfig.phone,
  address: baseSiteConfig.location,
};

export const DEFAULT_KEYWORDS = [
  'custom software development India',
  'custom CRM development',
  'AI workflow automation',
  'WhatsApp Business API automation',
  'SaaS product engineering',
  'GST billing and ERP software',
  'business process automation',
  'Next.js web application development',
  'no per-user SaaS fee CRM',
  'VaidexTech',
];

function resolveAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalizedPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${siteConfig.url}${normalizedPath}`;
}

export function generateMetadata(seo: SEOData): Metadata {
  const title = seo.absoluteTitle
    ? seo.title
    : seo.title
      ? `${seo.title} | ${siteConfig.name}`
      : siteConfig.name;
  const description = seo.description || siteConfig.description;
  const canonical = seo.canonical
    ? resolveAbsoluteUrl(seo.canonical)
    : siteConfig.url;
  const ogTitle = seo.ogTitle || title;
  const ogDescription = seo.ogDescription || description;
  const ogImage = seo.ogImage
    ? resolveAbsoluteUrl(seo.ogImage)
    : resolveAbsoluteUrl(siteConfig.ogImage);
  const keywords = seo.keywords?.length
    ? Array.from(new Set([...seo.keywords, ...DEFAULT_KEYWORDS]))
    : DEFAULT_KEYWORDS;
  const shouldIndex = !seo.noIndex;
  const shouldFollow = !seo.noFollow;

  const verification: Metadata['verification'] = {};
  if (process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION) {
    verification.google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  }
  if (process.env.NEXT_PUBLIC_BING_VERIFICATION) {
    verification.other = {
      'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION,
    };
  }

  return {
    metadataBase: new URL(siteConfig.url),
    applicationName: siteConfig.name,
    title,
    description,
    keywords,
    authors: (seo.authors?.length ? seo.authors : [siteConfig.name]).map(name => ({
      name,
      url: siteConfig.url,
    })),
    creator: siteConfig.name,
    publisher: siteConfig.name,
    category: seo.section || 'Technology & Software Development',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    robots: {
      index: shouldIndex,
      follow: shouldFollow,
      googleBot: {
        index: shouldIndex,
        follow: shouldFollow,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph:
      seo.ogType === 'article'
        ? {
            type: 'article',
            locale: 'en_IN',
            url: canonical,
            siteName: siteConfig.name,
            title: ogTitle,
            description: ogDescription,
            publishedTime: seo.publishedTime,
            modifiedTime: seo.modifiedTime,
            authors: seo.authors,
            section: seo.section,
            tags: seo.tags,
            images: [
              {
                url: ogImage,
                width: 1200,
                height: 630,
                alt: ogTitle,
              },
            ],
          }
        : {
            type: 'website',
            locale: 'en_IN',
            url: canonical,
            siteName: siteConfig.name,
            title: ogTitle,
            description: ogDescription,
            images: [
              {
                url: ogImage,
                width: 1200,
                height: 630,
                alt: ogTitle,
              },
            ],
          },
    twitter: {
      card: seo.twitterCard || 'summary_large_image',
      site: siteConfig.twitterHandle,
      creator: siteConfig.twitterHandle,
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
    },
    alternates: {
      canonical,
      languages: {
        'en-IN': canonical,
        en: canonical,
        'x-default': canonical,
      },
    },
    ...(Object.keys(verification).length > 0 ? { verification } : {}),
  };
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.name,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    url: siteConfig.url,
    priceRange: '₹₹-₹₹₹',
    image: `${siteConfig.url}/opengraph-image`,
    logo: {
      '@type': 'ImageObject',
      url: `${siteConfig.url}/icons/icon-512.png`,
      width: 512,
      height: 512,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:30',
        closes: '19:00',
      },
    ],
    sameAs: [
      baseSiteConfig.socialLinks.linkedin,
      baseSiteConfig.socialLinks.twitter,
      baseSiteConfig.socialLinks.github,
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.phone,
      email: siteConfig.email,
      contactType: 'sales',
      availableLanguage: ['English', 'Hindi'],
      areaServed: ['IN', 'Worldwide'],
    },
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'IN',
      addressRegion: 'India',
    },
    email: siteConfig.email,
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'Place', name: 'Worldwide' },
    ],
    knowsAbout: [
      'Custom CRM Development',
      'Business Workflow Automation',
      'SaaS Product Engineering',
      'AI Agents and RAG Pipelines',
      'WhatsApp Business Cloud API',
      'GST Billing and Inventory ERP',
      'Next.js and TypeScript Web Applications',
      'E-commerce Storefronts',
    ],
  };
}

export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    inLanguage: 'en-IN',
    publisher: {
      '@id': `${siteConfig.url}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteConfig.url}/blog?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function generateServiceSchema(service: {
  name: string;
  description: string;
  url: string;
  provider: string;
  serviceType?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    url: service.url,
    provider: {
      '@type': 'Organization',
      '@id': `${siteConfig.url}/#organization`,
      name: service.provider,
    },
    serviceType: service.serviceType || 'Custom Software Development',
    areaServed: ['IN', 'Worldwide'],
  };
}

export function generateServicesCatalogSchema(divisions: ServiceDivision[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `${siteConfig.name} — Software & AI Solutions`,
    url: `${siteConfig.url}/solutions`,
    provider: {
      '@id': `${siteConfig.url}/#organization`,
    },
    itemListElement: divisions.flatMap(division =>
      division.services.map(service => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.shortDescription,
          url: `${siteConfig.url}/solutions#${service.id}`,
          category: division.title,
          provider: {
            '@id': `${siteConfig.url}/#organization`,
          },
        },
      }))
    ),
  };
}

export function generateProductListSchema(productList: Product[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${siteConfig.name} Products`,
    url: `${siteConfig.url}/products`,
    itemListElement: productList.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'SoftwareApplication',
        name: product.name,
        description: product.description,
        applicationCategory: product.category,
        operatingSystem: 'Web Browser',
        url: product.websiteUrl.startsWith('http')
          ? product.websiteUrl
          : `${siteConfig.url}${product.websiteUrl}`,
        creator: {
          '@id': `${siteConfig.url}/#organization`,
        },
      },
    })),
  };
}

export function generateIndustriesSchema(industryList: Industry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Industries Served by ${siteConfig.name}`,
    url: `${siteConfig.url}/industries`,
    itemListElement: industryList.map((industry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: `${industry.name} Software & Automation`,
        description: industry.description,
        url: `${siteConfig.url}/industries#${industry.slug}`,
        provider: {
          '@id': `${siteConfig.url}/#organization`,
        },
      },
    })),
  };
}

export function generateAboutPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: `About ${siteConfig.name}`,
    description: companyInfo.mission,
    url: `${siteConfig.url}/about`,
    mainEntity: {
      '@id': `${siteConfig.url}/#organization`,
    },
    about: teamMembers.map(member => ({
      '@type': 'Person',
      name: member.name,
      jobTitle: member.role,
      description: member.bio,
      worksFor: {
        '@id': `${siteConfig.url}/#organization`,
      },
      ...(member.linkedin ? { sameAs: [member.linkedin] } : {}),
    })),
  };
}

export function generateContactPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Contact ${siteConfig.name}`,
    description: `Start a custom software, CRM, or AI automation project with ${siteConfig.name}.`,
    url: `${siteConfig.url}/contact`,
    mainEntity: {
      '@id': `${siteConfig.url}/#organization`,
    },
  };
}

export function generateCollectionPageSchema(params: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: params.name,
    description: params.description,
    url: params.url,
    isPartOf: {
      '@id': `${siteConfig.url}/#website`,
    },
  };
}

export function generateBlogPostSchema(post: BlogPost) {
  const isTeamOrBrandAuthor =
    !post.author ||
    post.author.toLowerCase().includes('team') ||
    post.author.toLowerCase().includes('vaidextech');

  const wordCount = post.content
    ? post.content.trim().split(/\s+/).filter(Boolean).length
    : undefined;
  const imageUrl = post.coverImage
    ? resolveAbsoluteUrl(post.coverImage)
    : resolveAbsoluteUrl(siteConfig.ogImage);

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    image: [imageUrl],
    datePublished: post.createdAt,
    dateModified: post.updatedAt,
    articleSection: post.category,
    keywords: post.tags.join(', '),
    ...(wordCount ? { wordCount } : {}),
    inLanguage: 'en-IN',
    author: isTeamOrBrandAuthor
      ? {
          '@type': 'Person',
          name: 'Principal Solutions Architect',
          jobTitle: 'Founder & Lead Architect',
          worksFor: {
            '@id': `${siteConfig.url}/#organization`,
          },
          url: `${siteConfig.url}/about`,
        }
      : {
          '@type': 'Person',
          name: post.author,
          worksFor: {
            '@id': `${siteConfig.url}/#organization`,
          },
        },
    publisher: {
      '@id': `${siteConfig.url}/#organization`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteConfig.url}/blog/${post.slug}`,
    },
  };
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateProjectSchema(project: {
  name: string;
  description: string;
  url: string;
  image?: string;
  datePublished: string;
  author: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.name,
    description: project.description,
    url: project.url,
    ...(project.image ? { image: project.image } : {}),
    datePublished: project.datePublished,
    creator: {
      '@id': `${siteConfig.url}/#organization`,
      name: project.author,
    },
  };
}

export function generateJobPostingSchema(job: JobPosting) {
  const employmentTypeMap: Record<string, string> = {
    'Full-time': 'FULL_TIME',
    'Part-time': 'PART_TIME',
    Contract: 'CONTRACTOR',
    Internship: 'INTERN',
  };

  const postedDate = new Date(job.createdAt);
  const validThroughDate = new Date(
    (Number.isFinite(postedDate.getTime()) ? postedDate.getTime() : Date.now()) +
      90 * 24 * 60 * 60 * 1000
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: `${job.summary}\n\nSkills: ${job.skills.join(', ')}`,
    datePosted: job.createdAt,
    validThrough: validThroughDate.toISOString(),
    directApply: true,
    employmentType: employmentTypeMap[job.employmentType] || 'FULL_TIME',
    hiringOrganization: {
      '@type': 'Organization',
      '@id': `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      sameAs: siteConfig.url,
    },
    ...(job.workMode === 'Remote'
      ? {
          jobLocationType: 'TELECOMMUTE',
          applicantLocationRequirements: {
            '@type': 'Country',
            name: 'India',
          },
        }
      : {
          jobLocation: {
            '@type': 'Place',
            address: {
              '@type': 'PostalAddress',
              addressLocality: job.location,
              addressCountry: 'IN',
            },
          },
        }),
    url: `${siteConfig.url}/careers/${job.slug}`,
  };
}

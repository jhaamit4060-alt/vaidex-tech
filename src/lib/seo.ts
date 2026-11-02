import type { Metadata } from 'next';
import type { SEOData } from '@/types';

export const siteConfig = {
  name: 'TechVantage Solutions',
  tagline: 'Technology That Moves Your Business Forward.',
  description: 'We design and build intelligent software, business automation systems and digital experiences that help ambitious businesses simplify operations and accelerate growth.',
  url: 'https://techvantage.io',
  ogImage: '/images/og-default.jpg',
  twitterHandle: '@techvantage',
  email: 'hello@techvantage.io',
  phone: '+91 80 1234 5678',
  address: 'Bangalore, Karnataka, India',
};

export function generateMetadata(seo: SEOData): Metadata {
  const title = seo.title ? `${seo.title} | ${siteConfig.name}` : siteConfig.name;
  const description = seo.description || siteConfig.description;
  const canonical = seo.canonical ? `${siteConfig.url}${seo.canonical}` : siteConfig.url;
  const ogTitle = seo.ogTitle || title;
  const ogDescription = seo.ogDescription || description;
  const ogImage = seo.ogImage ? `${siteConfig.url}${seo.ogImage}` : siteConfig.ogImage;

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    robots: {
      index: !seo.noIndex,
      follow: !seo.noFollow,
    },
    openGraph: {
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
    },
  };
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/logo.svg`,
    sameAs: [
      'https://linkedin.com/company/techvantage',
      'https://twitter.com/techvantage',
      'https://github.com/techvantage',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.phone,
      contactType: 'customer service',
      availableLanguage: ['English', 'Hindi'],
    },
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bangalore',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
    },
  };
}

export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteConfig.url}/search?q={search_term_string}`,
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
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    url: service.url,
    provider: {
      '@type': 'Organization',
      name: service.provider,
    },
    serviceType: 'Software Development',
    areaServed: 'IN',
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
  image: string;
  datePublished: string;
  author: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.name,
    description: project.description,
    url: project.url,
    image: project.image,
    datePublished: project.datePublished,
    author: {
      '@type': 'Organization',
      name: project.author,
    },
  };
}
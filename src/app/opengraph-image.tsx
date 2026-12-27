import { ImageResponse } from 'next/og';
import { siteConfig } from '@/config/site';

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: '#09090b',
          backgroundImage:
            'radial-gradient(circle at 15% 15%, rgba(79, 70, 229, 0.32), transparent 45%), radial-gradient(circle at 85% 80%, rgba(124, 58, 237, 0.28), transparent 45%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '26px',
                fontWeight: 800,
              }}
            >
              →
            </div>
            <span style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '-0.02em' }}>
              {siteConfig.name}
            </span>
          </div>
          <div
            style={{
              padding: '10px 20px',
              borderRadius: '9999px',
              border: '1px solid rgba(129, 140, 248, 0.4)',
              backgroundColor: 'rgba(79, 70, 229, 0.15)',
              color: '#a5b4fc',
              fontSize: '18px',
              fontWeight: 600,
            }}
          >
            100% Code Ownership • Zero SaaS Per-Seat Tax
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '960px' }}>
          <div
            style={{
              fontSize: '60px',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
            }}
          >
            Custom Software, CRM & AI Automation Built for Measurable ROI.
          </div>
          <div style={{ fontSize: '24px', color: '#a1a1aa', lineHeight: 1.45 }}>
            Production-ready web apps, WhatsApp CRM pipelines, multi-tenant SaaS & high-converting storefronts.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255,255,255,0.12)',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#d4d4d8',
          }}
        >
          <span>12+ Production Systems Live</span>
          <span>•</span>
          <span>Creators of Leadify CRM & Mindora</span>
          <span>•</span>
          <span style={{ color: '#818cf8', fontWeight: 600 }}>{siteConfig.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

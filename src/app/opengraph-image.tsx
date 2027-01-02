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
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #0F172A 0%, #1E1B4B 100%)',
                border: '1px solid rgba(255,255,255,0.16)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="34" height="34" viewBox="0 0 64 64" fill="none">
                <polygon points="8,14 19,14 29,40.5 39,14 46,14 31.5,51 24,51" fill="#FFFFFF" />
                <polygon points="48.5,14 56,14 41.5,51 34,51" fill="#818CF8" />
              </svg>
            </div>
            <span style={{ fontSize: '30px', fontWeight: 800, letterSpacing: '-0.03em' }}>
              Vaidex<span style={{ color: '#818cf8', fontWeight: 700 }}>Tech</span>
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

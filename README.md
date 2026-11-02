# TechVantage Solutions Website

A premium, production-ready technology company website built with Next.js 15, React 19, TypeScript, and Tailwind CSS.

## Features

- **Modern Stack**: Next.js 15 (App Router), React 19, TypeScript 5
- **Styling**: Tailwind CSS v4 with custom design system
- **Animations**: Framer Motion for smooth transitions
- **3D Graphics**: React Three Fiber / Three.js for interactive hero
- **Forms**: React Hook Form + Zod validation
- **Email**: Resend integration for contact form
- **SEO**: Complete metadata, sitemap, robots.txt, structured data
- **Accessibility**: WCAG 2.1 AA compliant, semantic HTML
- **Performance**: Optimized images, lazy loading, code splitting

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage
│   ├── solutions/         # Solutions page
│   ├── products/          # Products page
│   ├── portfolio/         # Portfolio page
│   ├── industries/        # Industries page
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── privacy-policy/    # Privacy policy
│   ├── terms/             # Terms of service
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   ├── sitemap.ts         # Sitemap generation
│   ├── robots.ts          # Robots.txt generation
│   └── manifest.ts        # PWA manifest
├── components/
│   ├── ui/                # Base UI components (Button, Card, Form)
│   ├── layout/            # Layout components (Header, Footer, Providers)
│   ├── hero/              # Hero section with 3D
│   ├── sections/          # Page sections
│   ├── services/          # Service-related components
│   ├── portfolio/         # Portfolio components
│   ├── products/          # Product components
│   └── three/             # Three.js components
├── data/                  # Content data (services, projects, clients, etc.)
├── lib/                   # Utilities (SEO, validation, design tokens)
├── types/                 # TypeScript type definitions
└── public/                # Static assets
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd tech-company

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `RESEND_API_KEY` | Resend API key for contact form emails | Yes |
| `CONTACT_TO_EMAIL` | Destination email for contact forms | Yes |
| `CONTACT_FROM_EMAIL` | Sender email address | No (defaults to Resend test) |
| `NEXT_PUBLIC_SITE_URL` | Production site URL | Yes |
| `NEXT_PUBLIC_GA_ID` | Google Analytics measurement ID | No |

## Available Scripts

```bash
npm run dev      # Start development server with Turbopack
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
npm run typecheck # Run TypeScript type checking
```

## Design System

The project uses a comprehensive design system defined in `src/lib/design-tokens.ts`:

- **Colors**: Brand, neutral, semantic, and surface colors
- **Typography**: Inter font family with fluid sizing
- **Spacing**: Consistent spacing scale
- **Shadows**: Layered shadow system
- **Border Radius**: Consistent radius values
- **Transitions**: Standardized easing curves

## Content Management

All content is centralized in `src/data/`:

- `navigation.ts` - Navigation and footer links
- `services.ts` - Service divisions and individual services
- `projects.ts` - Portfolio projects
- `products.ts` - Company products
- `clients.ts` - Client showcase
- `industries.ts` - Industry-specific content
- `company.ts` - Company info, team, values, approach

## Deployment

### Vercel (Recommended)

1. Push to GitHub/GitLab/Bitbucket
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Performance Targets

- Lighthouse Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+

## Accessibility

- Semantic HTML5 elements
- ARIA labels and roles
- Focus management
- Color contrast compliance
- Reduced motion support
- Skip links
- Keyboard navigation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - see LICENSE file for details.

## Contact

For questions about this project, contact hello@techvantage.io
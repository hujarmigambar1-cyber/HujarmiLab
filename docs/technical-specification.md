# HUJARMI LAB — Technical Specification

## 1. Project goals

Build a fast, maintainable, responsive personal technology website with a premium futuristic identity. The first release is a content-led portfolio and publication platform, not a complex web application.

## 2. Proposed stack

| Layer | Technology | Responsibility |
|---|---|---|
| Framework | Next.js | Routing, rendering, page composition |
| Language | TypeScript | Type safety |
| Styling | Tailwind CSS | Design tokens and responsive UI |
| Motion | Motion | Optional restrained transitions |
| Icons | Lucide | Consistent interface icons |
| Content | MDX | Articles and project documentation |
| Source control | GitHub | Versioning and collaboration |
| Hosting | Cloudflare Workers + OpenNext | Production deployment |

Validate the current compatibility and deployment requirements of the selected Next.js and OpenNext versions before implementation. Do not assume every Next.js feature is supported identically on every Cloudflare runtime.

## 3. Initial architecture

The initial release should be mostly static/content-driven:
- No database.
- No authentication.
- No admin dashboard.
- No server-side feature unless a concrete requirement justifies it.
- Store project and article content in version-controlled MDX.
- Store optimized images and brand assets in the repository or an appropriate static asset service.

This keeps operating cost and maintenance low while the site is being established.

## 4. Proposed project structure

```text
hujarmi-lab/
├── public/
│   ├── brand/
│   ├── images/
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── expertise/
│   │   ├── projects/
│   │   ├── innovation-lab/
│   │   ├── insights/
│   │   ├── contact/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   ├── content/
│   │   ├── projects/
│   │   └── insights/
│   └── lib/
├── docs/
├── .gitignore
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

This is a proposed structure, not an existing codebase.

## 5. Design tokens

Define centralized CSS variables or Tailwind theme tokens for:
- Midnight Navy: `#081426`
- Deep Space: `#101E35`
- Electric Blue: `#168BFF`
- Neon Cyan: `#00D9FF`
- Cloud White: `#F1F5FA`
- Steel Gray: `#8494AA`

Typography:
- Space Grotesk for headings.
- Inter for body text.
- JetBrains Mono for technical labels and code.

Use reusable spacing, radius, border, shadow, and container-width tokens. Avoid scattering raw color values throughout components.

## 6. Content model

### Project entry

Suggested fields:
- `title`
- `slug`
- `summary`
- `description`
- `category`
- `status`
- `technologies`
- `coverImage`
- `repositoryUrl` (optional)
- `liveUrl` (optional)
- `publishedAt` (optional)
- `featured`

Allowed status labels should distinguish Concept, In Progress, Experimental, and Released.

### Article entry

Suggested fields:
- `title`
- `slug`
- `excerpt`
- `date`
- `category`
- `tags`
- `coverImage` (optional)
- `draft`

Validate frontmatter at build time. Draft content must not be exposed publicly.

## 7. SEO and metadata

- Unique page title and description.
- Canonical URLs.
- Open Graph and social preview metadata.
- Sitemap.
- robots.txt.
- Semantic HTML and descriptive link text.
- Structured data only when it accurately represents the content.
- Meaningful page-specific metadata.

## 8. Performance

- Prefer static generation for content pages.
- Optimize images and use responsive dimensions.
- Avoid unnecessary client-side JavaScript.
- Lazy-load below-the-fold media.
- Use font loading strategies that avoid layout shifts.
- Keep animation optional and lightweight.
- Measure Core Web Vitals after deployment.

## 9. Accessibility

Target WCAG 2.2 AA practices:
- Keyboard access.
- Visible focus.
- Sufficient contrast.
- Semantic structure.
- Accessible names for controls.
- Alt text for meaningful images.
- Reduced-motion support.
- Responsive zoom and reflow.

## 10. Security and privacy

- Do not commit API keys, tokens, credentials, or private contact data.
- No secrets are required for the initial static content release.
- If a contact form or analytics is later added, review data collection, retention, spam protection, and privacy notice first.
- Keep dependencies updated and review build/deployment permissions.

## 11. Deployment plan

1. Develop locally or in the chosen cloud development environment.
2. Run linting, type checks, and production build.
3. Verify responsive layouts and accessibility.
4. Configure Cloudflare Workers with the supported OpenNext adapter.
5. Add required deployment configuration and environment variables only when needed.
6. Deploy to a preview environment.
7. Test routes, metadata, assets, and performance.
8. Connect a custom domain only after approval.

## 12. Quality checklist

- [ ] All navigation links work.
- [ ] All pages render on desktop, tablet, and mobile.
- [ ] No horizontal overflow.
- [ ] Keyboard navigation and focus states work.
- [ ] Reduced-motion preference is respected.
- [ ] Images have appropriate alt text and dimensions.
- [ ] SEO metadata, sitemap, and robots.txt are present.
- [ ] No secrets are committed.
- [ ] Project statuses and claims are accurate.
- [ ] Production build and Cloudflare preview pass.

## 13. Current implementation status

This repository currently documents the approved brand and initial technical direction. Application code, deployment configuration, and production hosting have not yet been created.

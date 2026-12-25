# Winnipeg Car Towing Service

A compact towing website adapted from the user’s EasyTowing baseline. The homepage contains a short hero, services, gallery, verified Google review excerpts and phone/WhatsApp contact. It retains the moving service strip, light/dark themes, mobile navigation and accessible gallery. The original EasyTowing project is unchanged.

## Run locally

```powershell
npm.cmd ci
npm.cmd run dev
```

Open http://127.0.0.1:3001. Start-Preview.cmd runs the same command.

For an optimized local preview:

```powershell
npm.cmd run build
npm.cmd run start
```

## Production build

Set the final HTTPS domain in the hosting environment or copy .env.example to .env.local and fill in CANONICAL_DOMAIN. Then run:

```powershell
npm.cmd run build:production
npm.cmd run start:production
```

The production build enables indexing, canonical URLs, social metadata, sitemap.xml and Organization/Service structured data. It fails with a clear error if the final domain is missing. The production start script preserves that mode; PORT can override 3001. Both local start commands bind to 127.0.0.1. The hosting setup can use its normal public-facing server or reverse proxy when deployment is requested.

Local/development previews remain noindex. The public site uses https://winnipegcartowing.com/ at the domain root. The GitHub Pages workflow receives its HTTPS origin and empty base path from Pages settings; public/CNAME and the build checks prevent publishing the old repository prefix. See GITHUB_DEPLOYMENT.md.

## Verify

```powershell
npm.cmd run typecheck
# With a local server running:
npm.cmd test
```

The browser suite checks routes, all service pages, mobile/desktop layouts, phone destinations, navigation, gallery controls, themes and deployment metadata. TEST_ORIGIN selects the local server. EXPECT_PRODUCTION=1 and CANONICAL_DOMAIN verify a production-mode build. Checks do not place calls or send enquiries. Screenshots and results are in .qa/.

## Content

- Business details: src/lib/site-config.ts
- Services: src/lib/content.ts
- Gallery and page images: src/lib/photos.ts and public/images/winnipeg-luxury-*.webp
- Gallery generation prompts and provenance: docs/GENERATED_GALLERY.md
- Reviews: src/lib/reviews.ts (Google snapshot checked December 6, 2026)
- Google Analytics: src/lib/analytics.ts, using the owner-supplied G-SPNPCXR2X2 ID in production. Analytics cookie choices are available in the footer; advertising consent remains denied. Local development does not load the tag. Browser QA stubs the external tag to avoid sending test traffic.
- Original vector logo: public/images/winnipeg-brand-mark.svg and winnipeg-logo.svg
- Illustrated homepage emblem: public/images/winnipeg-premium-emblem-*w.webp; prompt and provenance in docs/BRAND_ART.md
- Source references: docs/SOURCES.md
- Deployment: GITHUB_DEPLOYMENT.md

Contact is by phone or an editable WhatsApp draft to 204-979-4444. There is no enquiry form or call-notes tool. The legacy /request-help route redirects to /contact. The owner confirmed 24/7 service and a 25-minute arrival estimate; customers are prompted to confirm timing on their call. No EasyTowing contact destinations, reviews, claims, tracking or credentials are reused.

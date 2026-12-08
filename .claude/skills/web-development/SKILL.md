---
name: web-development
description: Build the marketing website, waitlist, free calculators (sauna heat dose, protein, 1RM) and SEO-ready content pages. Use for website or landing-page work.
---

# Web development

## Pages
Home, features (5 jobs), pricing, waitlist, evidence library / blog, calculators, privacy, terms, medical disclaimer, editorial policy (named medical reviewer).

## Calculators
Sauna heat-dose, protein for lifters and GLP-1 users, 1RM, TDEE. Run client-side; don't store inputs unless the user opts in; each result carries a disclaimer and an app CTA.

## Technical
- Static or SSR for SEO; sitemap, canonical URLs, schema.org (FAQPage, Article, MedicalWebPage where appropriate)
- Core Web Vitals green; images optimized
- **No ad pixels or session replay on health calculators or health content** (MHMDA treats health-related browsing data as consumer health data)
- Free-tier hosting first (Netlify/Vercel/Cloudflare)
- Forms: double opt-in for email (Brevo free tier)

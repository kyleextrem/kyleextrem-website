# kyleextrem.com

Personal site for Kyle Extrem — Next.js 14, TypeScript, Tailwind CSS. Deploy on [Vercel](https://vercel.com).

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Before deploy

1. Add your profile photo at `public/kyle.jpg` (homepage header).
2. Add photos to `public/photos/` (jpg, png, webp, etc.).
3. Replace the Beehiiv placeholder in `components/BeehiivEmbed.tsx` with your embed code.
4. Update social URLs in `components/SocialLinks.tsx` if needed.
5. Replace `[year]` on the about page when you’re ready.

## Content

Writing lives in `content/writing/*.mdx` with frontmatter:

```yaml
---
title: "Post title"
date: "2026-06-01"
description: "One line"
---
```

## Deploy

Push to GitHub and import the repo in Vercel, or:

```bash
npx vercel
```

Set the production domain to `kyleextrem.com` in the Vercel project settings.

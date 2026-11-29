# Sanity Blog Migration Guide

This document explains how to set up Sanity and import the seed content.

## Setup Steps

### 1. Create a Sanity Project

If you don't have a Sanity account yet:

1. Go to [sanity.io](https://sanity.io)
2. Sign up or log in
3. Create a new project
4. Choose a project name (e.g., "Kyle Extrem Blog")
5. Select a dataset name (use "production")
6. Note your Project ID

### 2. Configure Environment Variables

Add these environment variables to your Vercel project:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_REVALIDATE_SECRET=a-secure-random-string
```

For local development, create a `.env.local` file with the same variables.

### 3. Add CORS Origin

In your Sanity project settings (manage.sanity.io):

1. Go to Settings → API
2. Add CORS origins:
   - `http://localhost:3000` (for local development)
   - `https://www.kyleextrem.com` (for production)
   - `https://*.vercel.app` (for preview deployments)
3. Allow credentials: Yes

### 4. Import Seed Data

Install the Sanity CLI globally (if not already installed):

```bash
npm install -g sanity
```

Navigate to the project root and import the seed data:

```bash
cd sanity
sanity dataset import seed-data.ndjson production
```

This will import the existing "Why I Started The Working File" post.

### 5. Set Up Revalidation Webhook

In your Sanity project (manage.sanity.io):

1. Go to API → Webhooks
2. Create a new webhook
3. Name: "Vercel Revalidation"
4. URL: `https://www.kyleextrem.com/api/revalidate?secret=YOUR_SANITY_REVALIDATE_SECRET`
   (Replace `YOUR_SANITY_REVALIDATE_SECRET` with your actual secret)
5. Dataset: production
6. Trigger on: Create, Update, Delete
7. Filter: `_type == "post"`
8. HTTP method: POST
9. API version: v2024-11-01

### 6. Access the Studio

After deploying, you can access the Sanity Studio at:

- Local: `http://localhost:3000/studio`
- Production: `https://www.kyleextrem.com/studio`

The first time you access it, you'll need to log in with your Sanity account.

## Writing Posts

1. Go to `/studio` on your site
2. Click "Post" in the sidebar
3. Click "Create new"
4. Fill in:
   - Title (required)
   - Generate slug from title
   - Excerpt (optional but recommended)
   - Main image with alt text (optional)
   - Published at date
   - Body content (supports text, images, code blocks)
   - Tags (optional)
   - SEO overrides (optional)
5. Click Publish

The post will appear on `/writing` and at `/writing/[slug]`.

## Notes

- The site gracefully handles missing Sanity configuration by showing an empty post list
- Posts are cached and revalidated via webhook or on-demand
- RSS feed is automatically updated at `/writing/rss.xml`
- Posts are included in the sitemap
